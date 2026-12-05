import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { oauthReturnPath } from "./oauth-return-path";

describe("OAuth return paths", () => {
  it("preserves the local consent URL and authorization identifier", () => {
    assert.equal(
      oauthReturnPath("/.lovable/oauth/consent?authorization_id=a%2Fb"),
      "/.lovable/oauth/consent?authorization_id=a%2Fb",
    );
  });

  it("rejects external, network-path, backslash, and control-character redirects", () => {
    assert.equal(oauthReturnPath("https://outside.example"), "/");
    assert.equal(oauthReturnPath("//outside.example"), "/");
    assert.equal(oauthReturnPath("/\\outside.example"), "/");
    assert.equal(oauthReturnPath("/admin\u0000"), "/");
  });
});