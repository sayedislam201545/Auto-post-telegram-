import React from 'react';

export interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  is_premium?: boolean;
  added_to_attachment_menu?: boolean;
  allows_write_to_pm?: boolean;
  photo_url?: string;
}

export interface AppUser {
  telegramId: number;
  firstName: string;
  lastName?: string;
  username?: string;
  photoUrl?: string;
  languageCode?: string;
  isAdmin: boolean;
  createdAt: number;
  lastLogin: number;
}

export interface StatCard {
  title: string;
  value: number;
  icon: React.ReactNode;
}

export interface Post {
  id: string;
  userId: number;
  title?: string;
  message: string;
  imageUrl?: string;
  videoUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
  status: 'pending' | 'publishing' | 'completed' | 'failed';
  createdAt: number;
  updatedAt: number;
}

export interface Channel {
  id: string;
  userId: number;
  name: string;
  username: string;
  chatId: string;
  description?: string;
  status: 'active' | 'inactive';
  verificationStatus: 'verified' | 'unverified';
  createdAt: number;
  updatedAt: number;
}

export interface PostHistory {
  id: string;
  userId: number;
  postId: string;
  postTitle?: string;
  status: 'completed' | 'failed' | 'publishing';
  successChannels: string[];
  failedChannels: string[];
  errorDetails?: string;
  createdAt: number;
}

export interface ChannelHistory {
  id: string;
  userId: number;
  channelId: string;
  channelName: string;
  action: 'added' | 'updated' | 'deleted' | 'verification_changed';
  details: string;
  createdAt: number;
}

export interface SystemSettings {
  botUsername: string;
  botToken: string;
  webhookUrl: string;
  miniAppUrl: string;
  maintenanceMode: boolean;
  appVersion: string;
  forceUpdate: boolean;
  supportLink: string;
  privacyPolicy: string;
  terms: string;
}

export interface SystemLog {
  id: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  details?: string;
  createdAt: number;
}

export interface Notice {
  id: string;
  title: string;
  message: string;
  type: 'popup' | 'maintenance' | 'update';
  isActive: boolean;
  createdAt: number;
}

export interface PremiumPlan {
  id: string;
  name: string;
  price: number;
  maxChannels: number;
  maxDailyPosts: number;
  maxMonthlyPosts: number;
  priorityQueue: boolean;
  verificationBadge: boolean;
  features: string[];
  isActive: boolean;
  createdAt: number;
}
