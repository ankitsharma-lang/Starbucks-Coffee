import { client } from '@/lib/contentful';
import { detachExperienceStyles, fetchBySlug } from '@contentful/experiences-sdk-react';
import Experience from '@/components/Experience';


const experienceTypeId = process.env.CONTENTFUL_EXPERIENCE_TYPE_ID; // from .env.local
const localeCode = process.env.CONTENTFUL_LOCALE || 'en-US';

export default async function AppPage({ params, searchParams }) {
  const { slug } = await params;                            // ✅ Next.js 15: await params
  const { expEditorMode } = await searchParams;             // ✅ Next.js 15: await searchParams
  const isEditorMode = expEditorMode === 'true';

  const experience = await fetchBySlug({
    client,
    slug,
    experienceTypeId,
    localeCode,
    isEditorMode,
  });
console.log("experience", experience);

  const stylesheet = experience ? detachExperienceStyles(experience) : null;
  const experienceJSON = experience ? JSON.stringify(experience) : null;

  return (
    <main style={{ width: '100%' }}>
      {/* Track one page view per load (used by Insights metric) */}
      <PageTracking />
      {stylesheet && <style>{stylesheet}</style>}
      <Experience experienceJSON={experienceJSON} locale={localeCode} />
    </main>
  );
}
