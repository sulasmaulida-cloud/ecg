export type RhythmType = 'normal' | 'stemi' | 'vfib' | 'brady' | 'tachy' | 'asystole';

export interface RhythmInfo {
  id: RhythmType;
  name: string;
  indonesianName: string;
  defaultBpm: number;
  severity: 'normal' | 'warning' | 'danger';
  description: string;
  clinicalSign: string;
  actionRequired: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'L' | 'P';
  room: string;
  symptom: string;
  rhythm: RhythmType;
  bpm: number;
  timestamp: string;
  stElevated: boolean;
  qualityPassed: boolean;
}
