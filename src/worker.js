/**
 * Where a link from before the docs site moved goes when no page and no exact rule in `public/_redirects` answers it:
 * the page of the same name in the area that took its section over, or else the home page.
 *
 * Cloudflare tries the pages and `_redirects` first, and runs this for what neither holds. The area rules are not in
 * `_redirects` because the live site applied its `/docs/*` rule before the longer patterns listed above it.
 */
const AREAS = [
  ['/docs/access_management/', '/administration/access/'],
  ['/docs/plaidcloud/analyze/allocations/', '/guides/allocations/'],
  ['/docs/plaidcloud/analyze/projects/', '/guides/projects/'],
  ['/docs/plaidcloud/analyze/workflow-steps/', '/reference/workflow-steps/'],
  ['/docs/plaidcloud/analyze/workflows/', '/guides/workflows/'],
  ['/docs/plaidcloud/dashboards/', '/guides/dashboards/'],
  ['/docs/plaidcloud/document-management/', '/guides/documents/'],
  ['/docs/plaidcloud/expressions/', '/reference/expressions/lakehouse-v1/'],
];

export default {
  async fetch(request, env) {
    const { pathname, search, origin } = new URL(request.url);
    if (!pathname.startsWith('/docs/')) return env.ASSETS.fetch(request);

    const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
    const area = AREAS.find(([from]) => path.startsWith(from));
    if (area) {
      const page = `${origin}${area[1]}${path.slice(area[0].length)}${search}`;
      if ((await env.ASSETS.fetch(page)).status !== 404) return Response.redirect(page, 301);
    }
    return Response.redirect(`${origin}/${search}`, 301);
  },
};
