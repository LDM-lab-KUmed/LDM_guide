const githubSource = 'https://raw.githubusercontent.com/LDM-lab-KUmed/LDM_guide/';
const publishedBranch = 'site-published';
const baselineCommit = 'cafbed083b5e5a23544ca2e2f813f20d79c85104';

async function fetchCourse(revision) {
  try {
    const response = await fetch(`${githubSource}${revision}/index.html`, {
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 200) return response;
    await response.body?.cancel();
  } catch {
    return null;
  }
  return null;
}

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname !== '/' && pathname !== '/index.html') {
      return new Response('Not found', { status: 404 });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const latest = await fetchCourse(publishedBranch);
    const course = latest ?? await fetchCourse(baselineCommit);
    if (!course) {
      return new Response('교육 사이트를 잠시 불러올 수 없습니다.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
      });
    }

    const headers = {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    };
    if (request.method === 'HEAD') {
      await course.body?.cancel();
      return new Response(null, { headers });
    }
    return new Response(course.body, { headers });
  },
};
