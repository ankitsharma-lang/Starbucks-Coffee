// components/Experience.jsx
'use client';
import 'dotenv/config';

import { ExperienceRoot } from '@contentful/experiences-sdk-react';

export default function Experience({ experienceJSON, locale }) {
return <ExperienceRoot experience={experienceJSON} locale={locale} />;
}
