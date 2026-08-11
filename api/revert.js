const crypto = require('crypto');

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function getRepoConfig() {
  const owner = process.env.GITHUB_OWNER || 'carmelilany-lgtm';
  const repo = process.env.GITHUB_REPO || 'mada-stage3-lachish';
  const branch = process.env.GITHUB_BRANCH || 'main';
  const token = process.env.GITHUB_TOKEN;
  return { owner, repo, branch, token };
}

async function githubFetch(path, token, options = {}) {
  const res = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'mada-stage3-admin',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  return { ok: res.ok, status: res.status, data };
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return res.status(500).json({ ok: false, error: 'ADMIN_PASSWORD לא מוגדר בשרת' });
  }

  const { password, file } = req.body || {};
  if (!safeEqual(password, expected)) {
    return res.status(401).json({ ok: false, error: 'סיסמה שגויה' });
  }

  const allowedFiles = new Set(['index.html', 'lachish/index.html']);
  const filePath = allowedFiles.has(file) ? file : 'index.html';

  const { owner, repo, branch, token } = getRepoConfig();
  if (!token) {
    return res.status(500).json({ ok: false, error: 'GITHUB_TOKEN לא מוגדר בשרת' });
  }

  const commits = await githubFetch(
    `/repos/${owner}/${repo}/commits?path=${encodeURIComponent(filePath)}&sha=${encodeURIComponent(branch)}&per_page=5`,
    token
  );

  if (!commits.ok || !Array.isArray(commits.data)) {
    return res.status(502).json({
      ok: false,
      error: 'לא ניתן לקרוא את היסטוריית הגרסאות',
      details: commits.data?.message || commits.status,
    });
  }

  if (commits.data.length < 2) {
    return res.status(400).json({
      ok: false,
      error: 'אין גרסה קודמת לשחזור',
    });
  }

  const previousSha = commits.data[1].sha;
  const previous = await githubFetch(
    `/repos/${owner}/${repo}/contents/${filePath}?ref=${encodeURIComponent(previousSha)}`,
    token
  );

  if (!previous.ok || !previous.data?.content) {
    return res.status(502).json({
      ok: false,
      error: 'לא ניתן לקרוא את הגרסה הקודמת',
      details: previous.data?.message || previous.status,
    });
  }

  const html = Buffer.from(previous.data.content, 'base64').toString('utf8');
  if (html.length < 100) {
    return res.status(502).json({ ok: false, error: 'הגרסה הקודמת נראית לא תקינה' });
  }

  const meta = await githubFetch(
    `/repos/${owner}/${repo}/contents/${filePath}?ref=${encodeURIComponent(branch)}`,
    token
  );

  if (!meta.ok || !meta.data?.sha) {
    return res.status(502).json({
      ok: false,
      error: 'לא ניתן לקרוא את הקובץ הנוכחי',
      details: meta.data?.message || meta.status,
    });
  }

  const put = await githubFetch(`/repos/${owner}/${repo}/contents/${filePath}`, token, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `שחזור לגרסה הקודמת של ${filePath}`,
      content: Buffer.from(html, 'utf8').toString('base64'),
      sha: meta.data.sha,
      branch,
    }),
  });

  if (!put.ok) {
    return res.status(502).json({
      ok: false,
      error: 'השחזור נכשל — נסו שוב',
      details: put.data?.message || put.status,
    });
  }

  return res.status(200).json({
    ok: true,
    commit: put.data?.commit?.sha || null,
    restoredFrom: previousSha,
  });
};
