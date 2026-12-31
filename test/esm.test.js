// Runs against the built package: `npm test` builds first.
const test = require('node:test');
const assert = require('node:assert/strict');

test('loads with import as well as require', async () => {
    const esm = await import('@cleanlist-ai/sdk');
    const cjs = require('@cleanlist-ai/sdk');
    assert.equal(typeof esm.Cleanlist, 'function');
    assert.notEqual(esm.Cleanlist, cjs.Cleanlist); // import really used dist/esm
    assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort());
});
