import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distDir = path.join(rootDir, 'dist');
const docsDir = path.join(rootDir, 'docs');
const publicDir = path.join(rootDir, 'public');

const SITE_URL = 'https://nathanielfaborada.github.io';

const STATIC_PUBLIC_ROUTES = [
  {
    filename: 'projects.html',
    path: '/projects',
    title: 'All Projects | Nathaniel Faborada',
    description:
      'Chronological directory of software engineering projects, web applications, and developer tools built by Nathaniel Faborada from newest to oldest.',
  },
  {
    filename: 'certificates.html',
    path: '/certificates',
    title: 'Certifications & Credentials | Nathaniel Faborada',
    description:
      'Verified role certifications, software engineering skills assessments, and internship completion credentials earned by Nathaniel Faborada.',
  },
  {
    filename: 'collaborators.html',
    path: '/collaborators',
    title: 'Collaborators & Organizations | Nathaniel Faborada',
    description:
      'Academic capstone teams, internship colleagues, and project organizations collaborating with Nathaniel Faborada.',
  },
  {
    filename: 'about.html',
    path: '/about',
    title: 'About Nathaniel Faborada | Junior Software Developer',
    description:
      'In-depth background, technical competencies, work history, and academic credentials of Nathaniel Faborada.',
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(baseHtml, { title, description, canonicalUrl, noindex = false }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  if (noindex) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '');
  } else if (canonicalUrl) {
    const safeUrl = escapeHtml(canonicalUrl);
    if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/.test(html)) {
      html = html.replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${safeUrl}" />`
      );
    }
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${safeUrl}" />`
    );
  }

  return html;
}

const distIndex = path.join(distDir, 'index.html');
if (fs.existsSync(distIndex)) {
  const baseHtml = fs.readFileSync(distIndex, 'utf8');

  for (const route of STATIC_PUBLIC_ROUTES) {
    const routeHtml = buildRouteHtml(baseHtml, {
      title: route.title,
      description: route.description,
      canonicalUrl: `${SITE_URL}${route.path}`,
    });
    fs.writeFileSync(path.join(distDir, route.filename), routeHtml, 'utf8');
  }
  console.log(
    `Generated HTTP 200 static HTML route shells: ${STATIC_PUBLIC_ROUTES.map((r) => r.filename).join(', ')}`
  );

  const notFoundHtml = buildRouteHtml(baseHtml, {
    title: '404 - Page Not Found | Nathaniel Faborada',
    description: 'The page you are looking for does not exist or may have been moved.',
    noindex: true,
  });
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
  console.log('Generated 404.html SPA router fallback with noindex meta.');
}

const publicAssetsDir = path.join(publicDir, 'assets');
if (fs.existsSync(publicAssetsDir) && fs.existsSync(distDir)) {
  const distAssetsDir = path.join(distDir, 'assets');
  if (!fs.existsSync(distAssetsDir)) fs.mkdirSync(distAssetsDir, { recursive: true });
  fs.cpSync(publicAssetsDir, distAssetsDir, { recursive: true });
}

for (const staticFile of ['_redirects', '.nojekyll', 'robots.txt', 'sitemap.xml']) {
  const srcFile = path.join(publicDir, staticFile);
  if (fs.existsSync(srcFile) && fs.existsSync(distDir)) {
    fs.copyFileSync(srcFile, path.join(distDir, staticFile));
  }
}

if (fs.existsSync(distDir)) {
  if (fs.existsSync(docsDir)) {
    fs.rmSync(docsDir, { recursive: true, force: true });
  }
  fs.mkdirSync(docsDir, { recursive: true });
  fs.cpSync(distDir, docsDir, { recursive: true });
  console.log('Synchronized dist/ (including static route entrypoints and SEO manifests) to docs/.');
}
