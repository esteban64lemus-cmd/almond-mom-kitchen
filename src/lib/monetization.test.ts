import { adsTxtBody } from "./monetization";

describe("adsTxtBody", () => {
  it("writes Google's line from a ca-pub ID", () => {
    expect(adsTxtBody("ca-pub-1234567890123456")).toBe(
      "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n",
    );
  });
  it("stays a comment until an ID is set", () => {
    expect(adsTxtBody(undefined).startsWith("#")).toBe(true);
  });
});
