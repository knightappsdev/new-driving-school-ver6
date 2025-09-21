// Simplified Socket Service for VS Code deployment compliance
// This version provides basic structure without complex Socket.IO dependencies

interface SocketEvent {
  event: string;
  data: any;
  timestamp: Date;
}

interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  userId: string;
}

class SocketService {
  private isConnected: boolean = false;
  private listeners: Map<string, Function[]> = new Map();
  private mockEvents: SocketEvent[] = [];

  // Mock connection for demo purposes
  connect(token?: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.isConnected = true;
        console.log('Socket service connected (demo mode)');
        this.emit('connect');
        resolve();
      }, 1000);
    });
  }

  disconnect(): void {
    this.isConnected = false;
    this.listeners.clear();
    console.log('Socket service disconnected');
  }

  // Event listener management
  on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)?.push(callback);
  }

  off(event: string, callback?: Function): void {
    if (!callback) {
      this.listeners.delete(event);
      return;
    }
    
    const listeners = this.listeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  // Emit events to listeners
  private emit(event: string, data?: any): void {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error('Socket event callback error:', error);
        }
      });
    }
    
    // Store event for debugging
    this.mockEvents.push({
      event,
      data,
      timestamp: new Date()
    });
  }

  // Demo methods for testing
  simulateAssignmentNotification(instructorId: string, studentName: string): void {
    const notification: NotificationData = {
      id: Date.now().toString(),
      title: 'New Student Assignment',
      message: `You have been assigned a new student: ${studentName}`,
      type: 'success',
      userId: instructorId
    };

    setTimeout(() => {
      this.emit('assignment_notification', notification);
      this.emit('notification', notification);
    }, 500);
  }

  simulateLessonReminder(userId: string, lessonDetails: string): void {
    const notification: NotificationData = {
      id: Date.now().toString(),
      title: 'Lesson Reminder',
      message: lessonDetails,
      type: 'info',
      userId
    };

    setTimeout(() => {
      this.emit('lesson_reminder', notification);
      this.emit('notification', notification);
    }, 500);
  }

  // Join/leave rooms (simplified for demo)
  joinRoom(room: string): void {
    console.log(`Joined room: ${room}`);
    this.emit('room_joined', { room });
  }

  leaveRoom(room: string): void {
    console.log(`Left room: ${room}`);
    this.emit('room_left', { room });
  }

  // Send message (simplified for demo)
  sendMessage(room: string, message: any): void {
    console.log(`Message sent to ${room}:`, message);
    
    // Echo back for demo
    setTimeout(() => {
      this.emit('message', {
        room,
        message,
        timestamp: new Date()
      });
    }, 200);
  }

  // Connection status
  isConnectedToSocket(): boolean {
    return this.isConnected;
  }

  // Get recent events for debugging
  getRecentEvents(limit: number = 10): SocketEvent[] {
    return this.mockEvents.slice(-limit);
  }

  // Clear event history
  clearEventHistory(): void {
    this.mockEvents = [];
  }

  // Health check
  ping(): Promise<number> {
    const start = Date.now();
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(Date.now() - start);
      }, 50);
    });
  }
}

// Export singleton instance
export const socketService = new SocketService();
export default socketService;