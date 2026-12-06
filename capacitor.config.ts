import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'de.acura.app',
  appName: 'A-CURA Pflege',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
