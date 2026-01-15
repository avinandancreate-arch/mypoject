
export enum TabType {
  DASHBOARD = 'dashboard',
  LIVE = 'live',
  RECORDINGS = 'recordings',
  ALERTS = 'alerts',
  ANALYTICS = 'analytics',
  SETTINGS = 'settings'
}

export interface Camera {
  id: string;
  name: string;
  location: string;
  image: string;
  status: 'live' | 'offline' | 'motion';
  resolution: string;
  bitrate: string;
  fps: number;
  health: number; // 0-100
  detections?: string[];
}

export interface SecurityEvent {
  id: string;
  type: 'motion' | 'person' | 'vehicle' | 'package' | 'door';
  location: string;
  time: string;
  date: 'today' | 'yesterday' | string;
  thumbnail: string;
  hasSeen: boolean;
  priority: 'low' | 'medium' | 'high';
}

export interface ActivityHistory {
  time: string;
  event: string;
  isImportant?: boolean;
}
