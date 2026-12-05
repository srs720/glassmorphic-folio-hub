import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { adminFieldDefault } from "./admin-field-defaults";

describe("admin visibility field defaults", () => {
  it("keeps new boolean visibility fields private until selected", () => {
    assert.equal(adminFieldDefault("boolean", undefined), false);
  });
});