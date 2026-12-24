import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { AstroIntegration, HookParameters } from "astro";

type ServeStatus = {
  Web?: Record<string, { Handlers?: Record<string, { Proxy?: string }> }>;
};

const LOOPBACK_HOSTS = ["localhost", "127.0.0.1", "[::1]"];

/**
 * The dev server runs on a remote machine behind `tailscale serve`, so this
 * shows the address that actually reaches it in the `astro dev` banner.
 */
export function tailscaleDevUrl(): AstroIntegration {
  let server: HookParameters<"astro:server:setup">["server"] | undefined;

  return {
    name: "tailscale-dev-url",
    hooks: {
      "astro:server:setup": options => {
        server = options.server;
      },
      "astro:server:start": async ({ address }) => {
        try {
          const { stdout } = await promisify(execFile)(
            "tailscale",
            ["serve", "status", "--json"],
            { timeout: 2000 }
          );
          const { Web = {} }: ServeStatus = JSON.parse(stdout);

          for (const [host, { Handlers }] of Object.entries(Web)) {
            const proxy = URL.parse(Handlers?.["/"]?.Proxy ?? "");
            if (
              proxy &&
              LOOPBACK_HOSTS.includes(proxy.hostname) &&
              Number(proxy.port) === address.port
            ) {
              server?.resolvedUrls?.network.push(
                `https://${host.replace(/:443$/, "")}/`
              );
            }
          }
        } catch {
          // No usable Tailscale here: leave the banner as it is.
        }
      },
    },
  };
}
