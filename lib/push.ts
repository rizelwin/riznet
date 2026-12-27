import { PushNotifications } from '@capacitor/push-notifications';

export async function initPush() {
  await PushNotifications.requestPermissions();

  await PushNotifications.register();

  PushNotifications.addListener(
    'registration',
    token => {
      console.log(token.value);
    }
  );
}