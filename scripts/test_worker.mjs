import assert from 'node:assert/strict';
import { test } from 'node:test';

import worker from '../src/worker.js';

const SITE = 'https://docs.example.com';
const PAGES = ['/guides/dashboards/', '/guides/dashboards/filters/'];
const ASSETS = {
  fetch: async (request) => {
    const { pathname } = new URL(request.url ?? request);
    return new Response(pathname, { status: PAGES.includes(pathname) ? 200 : 404 });
  },
};

for (const [path, to] of [
  ['/docs/plaidcloud/dashboards/filters/', '/guides/dashboards/filters/'],
  ['/docs/plaidcloud/dashboards/filters?tab=1', '/guides/dashboards/filters/?tab=1'],
  ['/docs/plaidcloud/dashboards', '/guides/dashboards/'],
  ['/docs/plaidcloud/dashboards/no-such-page/', '/'],
  ['/docs/plaidcloud/dashboards-old/filters/', '/'],
  ['/docs/assignments/anything/', '/'],
]) {
  test(`${path} goes to ${to}`, async () => {
    const response = await worker.fetch(new Request(SITE + path), { ASSETS });
    assert.deepEqual([response.status, response.headers.get('location')], [301, SITE + to]);
  });
}

test('a missing page outside /docs/ gets the 404 page', async () => {
  const response = await worker.fetch(new Request(`${SITE}/guides/no-such-page/`), { ASSETS });
  assert.deepEqual([response.status, await response.text()], [404, '/guides/no-such-page/']);
});
