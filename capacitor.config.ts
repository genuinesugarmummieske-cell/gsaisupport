import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.genuinesugarmummies.gsai',
  appName: 'GS AI',
  webDir: 'public',
  server: {
    url: 'https://gs-ai-master.vercel.app',
    cleartext: false,
  },
  android: {
    backgroundColor: '#ffffff',
    allowMixedContent: false,
    captureInput: true,
  },
};

export default config;
