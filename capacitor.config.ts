import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.matrouhjobs.app',
  appName: 'وظائف مطروح',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
