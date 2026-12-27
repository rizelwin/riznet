// capacitor.config.ts
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.riznetofficial.app',
  appName: 'RizNet Official',
  webDir: 'out',
  
  server: {
    androidScheme: 'https',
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
    
    FirebaseAuthentication: {
      skipNativeAuth: false,
      providers: [
        'google.com',
        'facebook.com',
      ],
    },
    
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
    
    LocalNotifications: {
      sound: 'default',
      iconColor: '#0d9488',
      smallIcon: 'ic_stat_notifications',
      accentColor: '#0d9488',
    },
    
    Camera: {
      presentationStyle: 'fullscreen',
      quality: 90,
      saveToGallery: false,
      resultType: 'uri',
    },
    
    Geolocation: {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    },
    
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#000000',
      overlays: true,
    },
    
    Preferences: {
      group: 'riznet_official',
    },
  },
};

export default config;