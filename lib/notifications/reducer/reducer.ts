import { NotificationState, NotificationAction } from '@/types/notification';
import { NOTIFICATION_ACTIONS } from '../constants';
import { initialState } from './state';

export function notificationReducer(
  state: NotificationState = initialState,
  action: NotificationAction
): NotificationState {
  switch (action.type) {
    case NOTIFICATION_ACTIONS.SET_NOTIFICATIONS:
      return {
        ...state,
        notifications: action.payload,
        unreadCount: action.payload.filter(n => n.status === 'pending').length,
        error: null,
      };

    case NOTIFICATION_ACTIONS.ADD_NOTIFICATION:
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
        unreadCount: state.unreadCount + (action.payload.status === 'pending' ? 1 : 0),
      };

    case NOTIFICATION_ACTIONS.MARK_AS_READ:
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload
            ? { ...n, status: 'read' as const, read_at: new Date().toISOString() }
            : n
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      };

    case NOTIFICATION_ACTIONS.MARK_ALL_AS_READ:
      return {
        ...state,
        notifications: state.notifications.map(n => ({
          ...n,
          status: 'read' as const,
          read_at: new Date().toISOString(),
        })),
        unreadCount: 0,
      };

    case NOTIFICATION_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case NOTIFICATION_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };

    case NOTIFICATION_ACTIONS.UPDATE_UNREAD_COUNT:
      return { ...state, unreadCount: action.payload };

    default:
      return state;
  }
}