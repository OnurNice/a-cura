import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'de.acura.app',
  appName: 'A-CURA Pflege',
  webDir: 'dist',
  server: {
    url: 'https://a-cura.onur-nice.workers.dev',
    androidScheme: 'https'
  }
};

export default config;
