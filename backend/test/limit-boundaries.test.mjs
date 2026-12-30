import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLimit } from "../server/api/controllers/crypto/limit.ts";

test("only safe positive decimal strings are accepted", () => {
  assert.equal(parseLimit(String(Number.MAX_SAFE_INTEGER)), Number.MAX_SAFE_INTEGER);
  assert.equal(parseLimit("0007"), 7);
  for (const value of ["9007199254740992", "", " 2", 4, "1e2", "00", ["1"]]) {
    assert.equal(parseLimit(value), null);
  }
});
