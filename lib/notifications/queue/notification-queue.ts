import { Notification } from '@/types/notification';

type QueueTask = {
  id: string;
  type: 'process_notification' | 'batch_read' | 'sync_count';
  payload: any;
  timestamp: number;
  retries: number;
};

class NotificationQueue {
  private queue: QueueTask[] = [];
  private isProcessing = false;
  private maxRetries = 3;
  private retryDelay = 1000;

  enqueue(task: Omit<QueueTask, 'id' | 'timestamp' | 'retries'>): void {
    const newTask: QueueTask = {
      ...task,
      id: Math.random().toString(36).substring(7),
      timestamp: Date.now(),
      retries: 0,
    };
    
    this.queue.push(newTask);
    
    if (!this.isProcessing) {
      this.process();
    }
  }

  private async process(): Promise<void> {
    if (this.isProcessing || this.queue.length === 0) return;
    
    this.isProcessing = true;
    
    while (this.queue.length > 0) {
      const task = this.queue.shift()!;
      
      try {
        await this.executeTask(task);
      } catch (error) {
        console.error(`Queue task ${task.id} failed:`, error);
        
        if (task.retries < this.maxRetries) {
          task.retries++;
          setTimeout(() => {
            this.queue.push(task);
          }, this.retryDelay * task.retries);
        }
      }
    }
    
    this.isProcessing = false;
  }

  private async executeTask(task: QueueTask): Promise<void> {
    switch (task.type) {
      case 'process_notification':
        await this.processNotification(task.payload as Notification);
        break;
      case 'batch_read':
        await this.batchMarkRead(task.payload as string[]);
        break;
      case 'sync_count':
        await this.syncUnreadCount(task.payload as string);
        break;
      default:
        console.warn('Unknown queue task type:', task.type);
    }
  }

  private async processNotification(notification: Notification): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`Processed notification: ${notification.id}`);
  }

  private async batchMarkRead(ids: string[]): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 100));
    console.log(`Batch marked ${ids.length} notifications as read`);
  }

  private async syncUnreadCount(userId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 50));
    console.log(`Synced unread count for user: ${userId}`);
  }

  clear(): void {
    this.queue = [];
  }

  getQueueLength(): number {
    return this.queue.length;
  }
}

export const notificationQueue = new NotificationQueue();