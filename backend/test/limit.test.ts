import { strict as assert } from 'assert';
import { parseLimit } from '../server/api/controllers/crypto/limit';

describe('market data limits', () => {
  it('accepts positive decimal integers', () => {
    assert.equal(parseLimit('10'), 10);
    assert.equal(parseLimit('001'), 1);
  });

  it('rejects ambiguous or out-of-range query values', () => {
    for (const value of ['0', '-1', '1.2', '10x', '1e3', '9007199254740992', ['1', '2']]) {
      assert.equal(parseLimit(value), null);
    }
  });
});
