import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    plugins: ["oxc", "typescript", "unicorn"],
    categories: { correctness: "error" },
    rules: { "no-console": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    arrowParens: "avoid",
    printWidth: 80,
    trailingComma: "es5",
    sortPackageJson: false,
    sortTailwindcss: { stylesheet: "./src/styles/global.css" },
  },
});
