import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.moneylama.app',
  appName: 'Moneyllama',
  webDir: 'dist',
  android: {
    backgroundColor: '#05070D',
  },
  ios: {
    backgroundColor: '#05070D',
  },
  assets: {
    icon: 'logo new.jpeg',
  },
};

export default config;
