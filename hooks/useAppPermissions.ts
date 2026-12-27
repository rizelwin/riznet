import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { Camera } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { Preferences } from '@capacitor/preferences';
import { toast } from 'sonner';

export function useAppPermissions() {
  const [permissionsChecked, setPermissionsChecked] = useState(false);

  useEffect(() => {
    const isNative = typeof window !== 'undefined' && Capacitor.isNativePlatform();
    if (!isNative) {
      setPermissionsChecked(true);
      return;
    }

    checkAndRequestPermissions();
  }, []);

  const checkAndRequestPermissions = async () => {
    try {
      const { value: firstTime } = await Preferences.get({ key: 'first_app_open' });
      
      if (firstTime === null) {
        await requestNotificationPermission();
        await requestCameraPermission();
        await requestLocationPermission();
        
        await Preferences.set({ key: 'first_app_open', value: 'false' });
      }
      
      setPermissionsChecked(true);
    } catch (error) {
      console.error('Error checking permissions:', error);
      setPermissionsChecked(true);
    }
  };

  const requestNotificationPermission = async () => {
    try {
      const permStatus = await PushNotifications.checkPermissions();
      
      if (permStatus.receive === 'prompt') {
        const requestResult = await PushNotifications.requestPermissions();
        
        if (requestResult.receive === 'granted') {
          console.log(' Notification permission granted');
          await PushNotifications.register();
          toast.success('Notifikasi diaktifkan');
        }
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    }
  };

  const requestCameraPermission = async () => {
    try {
      const permStatus = await Camera.checkPermissions();
      
      if (permStatus.camera === 'prompt') {
        const requestResult = await Camera.requestPermissions();
        
        if (requestResult.camera === 'granted') {
          console.log(' Camera permission granted');
        }
      }
    } catch (error) {
      console.error('Error requesting camera permission:', error);
    }
  };

  const requestLocationPermission = async () => {
    try {
      const permStatus = await Geolocation.checkPermissions();
      
      if (permStatus.location === 'prompt') {
        const requestResult = await Geolocation.requestPermissions();
        
        if (requestResult.location === 'granted') {
          console.log(' Location permission granted');
        }
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
    }
  };

  return { permissionsChecked };
}