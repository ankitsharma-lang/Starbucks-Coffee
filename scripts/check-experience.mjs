import { client } from '../lib/contentful.js';

const slug = process.argv[2] || 'starbucksDemo';
const contentType = process.env.CONTENTFUL_EXPERIENCE_TYPE_ID;

if (!contentType) {
  console.error('CONTENTFUL_EXPERIENCE_TYPE_ID is missing. Set it in .env.local.');
  process.exit(1);
}

try {
  const res = await client.getEntries({
    content_type: contentType,
    'fields.slug': slug,
    include: 0,
    limit: 5,
  });
  console.log(JSON.stringify({
    usingHost: client.params?.host || '(default)',
    contentType,
    env: process.env.CONTENTFUL_ENV,
    locale: process.env.CONTENTFUL_LOCALE || 'en-US',
    total: res?.total ?? 0,
    slugsFound: res?.items?.map(i => i.fields?.slug) || [],
    ids: res?.items?.map(i => i.sys?.id) || [],
    published: res?.items?.map(i => i.sys?.publishedAt ? true : false) || [],
  }, null, 2));
} catch (e) {
  console.error('Error querying entries:', e.message);
  process.exit(1);
}
