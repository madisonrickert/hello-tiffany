import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const importFreshConfig = async () => {
  vi.resetModules();
  return (await import("./next.config")).default;
};

describe("next.config static export for GitHub Pages", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses static export output mode", async () => {
    const cfg = await importFreshConfig();
    expect(cfg.output).toBe("export");
  });

  it("emits trailing-slash URLs so GitHub Pages serves index.html cleanly", async () => {
    const cfg = await importFreshConfig();
    expect(cfg.trailingSlash).toBe(true);
  });

  it("disables the image optimizer (no Node server on Pages)", async () => {
    const cfg = await importFreshConfig();
    expect(cfg.images?.unoptimized).toBe(true);
  });

  it("does not declare headers() — unsupported with output: 'export'", async () => {
    const cfg = await importFreshConfig();
    expect(cfg.headers).toBeUndefined();
  });

  describe("basePath / assetPrefix", () => {
    beforeEach(() => {
      vi.resetModules();
    });

    it("scopes assets under /hello-tiffany in production (project page)", async () => {
      vi.stubEnv("NODE_ENV", "production");
      const cfg = await importFreshConfig();
      expect(cfg.basePath).toBe("/hello-tiffany");
      expect(cfg.assetPrefix).toBe("/hello-tiffany/");
    });

    it("uses no basePath in development (next dev serves at root)", async () => {
      vi.stubEnv("NODE_ENV", "development");
      const cfg = await importFreshConfig();
      expect(cfg.basePath).toBe("");
      expect(cfg.assetPrefix).toBe("");
    });
  });
});
