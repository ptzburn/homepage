import { createHash } from "node:crypto";
import { glob, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

/** Cloudflare rejects longer lines in `_headers`. */
const MAX_LINE_LENGTH = 2000;

// Comments are matched first so that a commented-out script is skipped.
const COMMENT_OR_SCRIPT =
  /<!--[\s\S]*?-->|<script(?=[\s/>])((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script[\s/>]/gi;
const ATTRIBUTE = /([^\s=/"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+)))?/g;

// Any other `type` makes the script a data block, which CSP ignores.
const EXECUTABLE_TYPE =
  /^(?:|module|importmap|speculationrules|(?:text|application)\/(?:x-)?(?:java|ecma)script)$/i;

function inlineScriptHashes(html: string): string[] {
  const hashes: string[] = [];

  for (const [, attributes, code] of html.matchAll(COMMENT_OR_SCRIPT)) {
    if (attributes === undefined || code === undefined) continue;

    const attrs = new Map(
      Array.from(
        attributes.matchAll(ATTRIBUTE),
        ([, name = "", double, single, bare]) =>
          [name.toLowerCase(), double ?? single ?? bare ?? ""] as const
      )
    );
    if (attrs.has("src")) continue;
    if (!EXECUTABLE_TYPE.test((attrs.get("type") ?? "").trim())) continue;

    hashes.push(createHash("sha256").update(code).digest("base64"));
  }

  return hashes;
}

/**
 * Writes the Cloudflare `_headers` file. The policy lists the hash of every
 * inline script on the site rather than one list per page: ClientRouter swaps
 * pages without a full load, so the first page's policy also applies to the
 * scripts of later pages.
 */
export function securityHeaders(): AstroIntegration {
  return {
    name: "security-headers",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const found = new Set<string>();

        for await (const file of glob("**/*.html", { cwd: outDir })) {
          const html = await readFile(join(outDir, file), "utf8");
          for (const hash of inlineScriptHashes(html)) found.add(hash);
        }

        const hashes = [...found].sort().map(hash => `'sha256-${hash}'`);
        const csp = [
          "default-src 'self'",
          // 'wasm-unsafe-eval': Pagefind search runs on WebAssembly.
          ["script-src 'self' 'wasm-unsafe-eval'", ...hashes].join(" "),
          // 'unsafe-inline': Shiki and view transitions use style attributes.
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data:",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'none'",
        ].join("; ");

        const lines = [
          "/*",
          `  Content-Security-Policy: ${csp}`,
          "  Strict-Transport-Security: max-age=31536000",
          "  X-Content-Type-Options: nosniff",
          "  Referrer-Policy: strict-origin-when-cross-origin",
          "  Permissions-Policy: camera=(), geolocation=(), microphone=()",
        ];

        for (const line of lines) {
          if (line.length > MAX_LINE_LENGTH) {
            throw new Error(
              `_headers line is ${line.length} characters, but Cloudflare allows ${MAX_LINE_LENGTH} (${hashes.length} inline script hashes): ${line.slice(0, 60)}…`
            );
          }
        }

        await writeFile(new URL("_headers", dir), `${lines.join("\n")}\n`);
        logger.info(`\`_headers\` written, ${hashes.length} script hashes`);
      },
    },
  };
}
