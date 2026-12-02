import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { formatDistance } from './distance.js';

test('rounds distances to the nearest tenth of a kilometre', () => {
    assert.equal(formatDistance(18.96), '19.0');
    assert.equal(formatDistance(18.94), '18.9');
    assert.equal(formatDistance(0.73), '0.7');
    assert.equal(formatDistance(0.04), '0.0');
});
