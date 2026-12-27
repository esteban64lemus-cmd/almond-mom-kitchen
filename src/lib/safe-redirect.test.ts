import { safeNextPath } from "./safe-redirect";

describe("safeNextPath", () => {
  it("keeps same-site paths", () => {
    expect(safeNextPath("/setup")).toBe("/setup");
    expect(safeNextPath("/journal/a?b=1")).toBe("/journal/a?b=1");
  });

  it("falls back for missing or off-site targets", () => {
    for (const bad of [null, "", "@evil.com", "evil.com", "//evil.com", "/\\evil.com", "https://evil.com"]) {
      expect(safeNextPath(bad)).toBe("/dashboard");
    }
  });
});
