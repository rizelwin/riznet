import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.riznetofficial.app',
  appName: 'RizNet Official',
  webDir: 'out',
  
  server: {
    androidScheme: 'https',
    // Uncomment development local server:
    // url: 'http://192.168.1.103:3000',
    // cleartext: true,
  },
  
  android: {
    allowMixedContent: false,
    backgroundColor: '#000000',
    overrideUserAgent: 'RizNet-Official-Android',
    webContentsDebuggingEnabled: false,
  },
  
  ios: {
    scheme: 'RizNetOfficial',
    backgroundColor: '#000000',
    limitsNavigationsToAppBoundDomains: true,
    preferredContentMode: 'mobile',
    overrideUserAgent: 'RizNet-Official-iOS',
  },
  
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      launchFadeOutDuration: 300,
      backgroundColor: '#000000',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    
    App: {
      disableBackButtonHandler: false,
    },
    
    Browser: {
      presentationStyle: 'fullscreen',
      toolbarColor: '#0d9488',
      preferredControlTintColor: '#ffffff',
    },
    
    Keyboard: {
      resize: 'body',
      resizeOnFullScreen: true,
      style: 'DARK',
    },
  },
};

export default config;