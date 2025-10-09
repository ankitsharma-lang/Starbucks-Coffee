'use client';

import { NinetailedProvider } from '@ninetailed/experience.js-next';
import { NinetailedInsightsPlugin } from '@ninetailed/experience.js-plugin-insights';

export default function Providers({ children }) {
  return (
    <NinetailedProvider
      clientId={process.env.NEXT_PUBLIC_NINETAILED_CLIENT_ID}
      environment={process.env.NEXT_PUBLIC_NINETAILED_ENVIRONMENT || 'main'}
      plugins={[new NinetailedInsightsPlugin()]}
    >
      {children}
    </NinetailedProvider>
  );
}
