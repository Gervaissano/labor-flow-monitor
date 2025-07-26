
import { z } from 'zod';

// Camera settings validation
export const cameraSettingsSchema = z.object({
  rtspUrl: z.string().url('Invalid RTSP URL').optional().or(z.literal('')),
  username: z.string().min(1, 'Username is required').max(50, 'Username too long'),
  password: z.string().min(1, 'Password is required').max(100, 'Password too long'),
  resolution: z.enum(['720p', '1080p', '4k']),
  motionDetection: z.boolean(),
  faceRecognition: z.boolean(),
  activityAnalysis: z.boolean(),
});

// Sensor settings validation
export const sensorSettingsSchema = z.object({
  networkIp: z.string().ip('Invalid IP address').optional().or(z.literal('')),
  port: z.string().regex(/^\d+$/, 'Port must be a number').refine(
    (val) => {
      const num = parseInt(val);
      return num >= 1 && num <= 65535;
    },
    'Port must be between 1 and 65535'
  ),
  protocol: z.enum(['mqtt', 'http', 'tcp']),
  collectionInterval: z.number().min(1, 'Interval must be at least 1 second').max(3600, 'Interval too large'),
  dataRetention: z.number().min(1, 'Retention must be at least 1 day').max(365, 'Retention too large'),
  autoCalibration: z.boolean(),
});

// Alert settings validation
export const alertSettingsSchema = z.object({
  idleThreshold: z.number().min(1, 'Threshold must be at least 1 minute').max(480, 'Threshold too large'),
  emailAlerts: z.boolean(),
  smsAlerts: z.boolean(),
  productivityThreshold: z.number().min(1, 'Threshold must be at least 1%').max(100, 'Threshold cannot exceed 100%'),
});

// System settings validation
export const systemSettingsSchema = z.object({
  timezone: z.enum(['utc', 'est', 'pst']),
  language: z.enum(['en', 'es', 'fr']),
  twoFactor: z.boolean(),
  auditLog: z.boolean(),
});

// User validation
export const userSchema = z.object({
  id: z.number(),
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['admin', 'supervisor', 'viewer']),
  active: z.boolean(),
});

export type CameraSettings = z.infer<typeof cameraSettingsSchema>;
export type SensorSettings = z.infer<typeof sensorSettingsSchema>;
export type AlertSettings = z.infer<typeof alertSettingsSchema>;
export type SystemSettings = z.infer<typeof systemSettingsSchema>;
export type UserData = z.infer<typeof userSchema>;
