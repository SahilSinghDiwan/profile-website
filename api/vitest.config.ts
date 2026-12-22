import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    cloudflareTest({
      wrangler: { configPath: "./wrangler.toml" },
      // Tests inject a fake AI binding; never open a session to the Cloudflare account.
      remoteBindings: false,
    }),
  ],
});
