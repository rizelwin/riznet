// lib/admob.ts
import { AdMob, BannerAdOptions, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';

export const ADMOB_CONFIG = {
  APP_ID: 'ca-app-pub-3718715222356798~8135690638',
  BANNER_ID: 'ca-app-pub-3718715222356798/XXXXXXXXXX',
  INTERSTITIAL_ID: 'ca-app-pub-3718715222356798/XXXXXXXXXX',
  REWARDED_ID: 'ca-app-pub-3718715222356798/XXXXXXXXXX',
  IS_TESTING: process.env.NODE_ENV === 'development',
  TESTING_DEVICES: ['BL8nmeEholUe1rovOBZHeaw7Ris8C-PP4PzPQhLgzXNnZetaeFMNykHD2M-M-uPE952ki2jQ_5QyrrkoM0wva50'],
};

export const initializeAdMob = async () => {
  try {
    await AdMob.initialize({
      testingDevices: ADMOB_CONFIG.IS_TESTING ? ADMOB_CONFIG.TESTING_DEVICES : [],
      initializeForTesting: ADMOB_CONFIG.IS_TESTING,
    });
    console.log('✅ AdMob initialized with App ID:', ADMOB_CONFIG.APP_ID);
  } catch (error) {
    console.error('❌ AdMob initialization error:', error);
  }
};

export const showBannerAd = async (position: BannerAdPosition = BannerAdPosition.BOTTOM_CENTER) => {
  try {
    const options: BannerAdOptions = {
      adId: ADMOB_CONFIG.IS_TESTING 
        ? 'ca-app-pub-3940256099942544/6300978111'
        : ADMOB_CONFIG.BANNER_ID,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position,
      margin: 80,
      isTesting: ADMOB_CONFIG.IS_TESTING,
    };
    await AdMob.showBanner(options);
    return true;
  } catch (error) {
    console.error('❌ Banner ad error:', error);
    return false;
  }
};

export const hideBannerAd = async () => {
  try {
    await AdMob.hideBanner();
    return true;
  } catch (error) {
    console.error('❌ Hide banner error:', error);
    return false;
  }
};

export const removeBannerAd = async () => {
  try {
    await AdMob.removeBanner();
    return true;
  } catch (error) {
    console.error('❌ Remove banner error:', error);
    return false;
  }
};

export const showInterstitialAd = async (): Promise<boolean> => {
  try {
    await AdMob.prepareInterstitial({
      adId: ADMOB_CONFIG.IS_TESTING
        ? 'ca-app-pub-3940256099942544/1033173712'
        : ADMOB_CONFIG.INTERSTITIAL_ID,
      isTesting: ADMOB_CONFIG.IS_TESTING,
    });
    await AdMob.showInterstitial();
    return true;
  } catch (error) {
    console.error('❌ Interstitial ad error:', error);
    return false;
  }
};

export const showRewardedAd = async (): Promise<boolean> => {
  try {
    await AdMob.prepareRewardVideoAd({
      adId: ADMOB_CONFIG.IS_TESTING
        ? 'ca-app-pub-3940256099942544/5224354917'
        : ADMOB_CONFIG.REWARDED_ID,
      isTesting: ADMOB_CONFIG.IS_TESTING,
    });
    await AdMob.showRewardVideoAd();
    return true;
  } catch (error) {
    console.error('❌ Rewarded ad error:', error);
    return false;
  }
};