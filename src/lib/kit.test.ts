import { addToKit } from "./kit";
import { adsTxtBody } from "./monetization";

describe("addToKit", () => {
  const env = process.env;
  afterEach(() => {
    process.env = env;
  });

  it("does nothing without keys", async () => {
    process.env = { ...env, KIT_API_KEY: "", KIT_FORM_ID: "" };
    const fetchImpl = jest.fn();
    await expect(addToKit("a@b.co", { fetchImpl })).resolves.toBe("skipped");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("uses the public form address when only the form ID is set", async () => {
    process.env = { ...env, KIT_API_KEY: "", KIT_FORM_ID: "311" };
    const fetchImpl = jest.fn().mockResolvedValue({ ok: true });
    await expect(addToKit("a@b.co", { fetchImpl })).resolves.toBe("ok");
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl).toHaveBeenCalledWith(
      "https://app.kit.com/forms/311/subscriptions",
      expect.objectContaining({ method: "POST", body: JSON.stringify({ email_address: "a@b.co" }) }),
    );
  });

  it("creates the subscriber, then adds them to the form", async () => {
    process.env = { ...env, KIT_API_KEY: "kit_test", KIT_FORM_ID: "311" };
    const fetchImpl = jest.fn().mockResolvedValue({ ok: true });
    await expect(addToKit("a@b.co", { fetchImpl, referrer: "journal" })).resolves.toBe("ok");
    expect(fetchImpl).toHaveBeenNthCalledWith(
      1,
      "https://api.kit.com/v4/subscribers",
      expect.objectContaining({ method: "POST" }),
    );
    expect(fetchImpl).toHaveBeenNthCalledWith(
      2,
      "https://api.kit.com/v4/forms/311/subscribers",
      expect.objectContaining({ method: "POST" }),
    );
    expect(fetchImpl.mock.calls[0][1].headers["X-Kit-Api-Key"]).toBe("kit_test");
  });

  it("reports failure without throwing", async () => {
    process.env = { ...env, KIT_API_KEY: "kit_test", KIT_FORM_ID: "311" };
    const fetchImpl = jest.fn().mockRejectedValue(new Error("network"));
    await expect(addToKit("a@b.co", { fetchImpl })).resolves.toBe("failed");
  });
});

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
