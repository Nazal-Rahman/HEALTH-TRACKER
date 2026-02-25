import { format, subDays, startOfDay } from "date-fns";

export interface DailyLog {
  date: string; // YYYY-MM-DD
  water: number; // ml
  steps: number;
  calories: number;
  healthScore: number;
}

export interface UserProfile {
  name: string;
  email: string;
  waterGoal: number;
  stepsGoal: number;
  caloriesGoal: number;
}

const STORAGE_KEY = "carenest_logs";
const PROFILE_KEY = "carenest_profile";

const defaultProfile: UserProfile = {
  name: "User",
  email: "user@carenest.app",
  waterGoal: 3000,
  stepsGoal: 10000,
  caloriesGoal: 2000,
};

export function getProfile(): UserProfile {
  const stored = localStorage.getItem(PROFILE_KEY);
  return stored ? JSON.parse(stored) : defaultProfile;
}

export function saveProfile(profile: UserProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function getTodayKey(): string {
  return format(new Date(), "yyyy-MM-dd");
}

function getAllLogs(): Record<string, DailyLog> {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
}

function saveLogs(logs: Record<string, DailyLog>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function getDailyLog(date?: string): DailyLog {
  const key = date || getTodayKey();
  const logs = getAllLogs();
  return logs[key] || { date: key, water: 0, steps: 0, calories: 0, healthScore: 0 };
}

export function calculateHealthScore(log: DailyLog, profile: UserProfile): number {
  const waterScore = Math.min(log.water / profile.waterGoal, 1) * 30;
  const stepsScore = Math.min(log.steps / profile.stepsGoal, 1) * 40;
  const caloriesScore = log.calories > 0
    ? Math.max(0, 1 - Math.abs(log.calories - profile.caloriesGoal) / profile.caloriesGoal) * 30
    : 0;
  return Math.round(waterScore + stepsScore + caloriesScore);
}

export function updateDailyLog(updates: Partial<DailyLog>, date?: string): DailyLog {
  const key = date || getTodayKey();
  const logs = getAllLogs();
  const current = logs[key] || { date: key, water: 0, steps: 0, calories: 0, healthScore: 0 };
  const updated = { ...current, ...updates, date: key };
  const profile = getProfile();
  updated.healthScore = calculateHealthScore(updated, profile);
  logs[key] = updated;
  saveLogs(logs);
  return updated;
}

export function addWater(amount: number): DailyLog {
  const current = getDailyLog();
  return updateDailyLog({ water: current.water + amount });
}

export function addSteps(amount: number): DailyLog {
  const current = getDailyLog();
  return updateDailyLog({ steps: current.steps + amount });
}

export function addCalories(amount: number): DailyLog {
  const current = getDailyLog();
  return updateDailyLog({ calories: current.calories + amount });
}

export function getLogsForRange(days: number): DailyLog[] {
  const logs = getAllLogs();
  const result: DailyLog[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const key = format(subDays(new Date(), i), "yyyy-MM-dd");
    result.push(logs[key] || { date: key, water: 0, steps: 0, calories: 0, healthScore: 0 });
  }
  return result;
}

export function getWeeklyAverage(): { water: number; steps: number; calories: number; score: number } {
  const logs = getLogsForRange(7);
  const activeLogs = logs.filter(l => l.water > 0 || l.steps > 0 || l.calories > 0);
  const count = activeLogs.length || 1;
  return {
    water: Math.round(activeLogs.reduce((s, l) => s + l.water, 0) / count),
    steps: Math.round(activeLogs.reduce((s, l) => s + l.steps, 0) / count),
    calories: Math.round(activeLogs.reduce((s, l) => s + l.calories, 0) / count),
    score: Math.round(activeLogs.reduce((s, l) => s + l.healthScore, 0) / count),
  };
}
