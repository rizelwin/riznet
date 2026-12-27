import { notificationReducer } from '../reducer';
import { NotificationState, NotificationAction } from '@/types/notification';
import { initialState } from '../reducer/state';

type Listener = () => void;

class NotificationStore {
  private state: NotificationState = initialState;
  private listeners: Set<Listener> = new Set();

  getState(): NotificationState {
    return this.state;
  }

  dispatch(action: NotificationAction): void {
    this.state = notificationReducer(this.state, action);
    this.notifyListeners();
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => {
      try {
        listener();
      } catch (error) {
        console.error('Error in store listener:', error);
      }
    });
  }

  reset(): void {
    this.state = initialState;
    this.notifyListeners();
  }
}

export const notificationStore = new NotificationStore();