// Central API client for the premium dashboard
const BASE_URL = 'http://localhost:8080/api';
const ML_URL = 'http://localhost:8080/api/ml';

// ─── Types ────────────────────────────────────────────────────────────────────
export interface AttendanceRecord {
  userName: string;
  date: string;
  time: string;
  status: string;
}

export interface UserRecord {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  weightKg?: number;
  targetWeightKg?: number;
  heightCm?: number;
  fitnessGoal?: string;
  experienceLevel?: string;
}

export interface WorkoutRecommendation {
  recommended_workout: string;
  muscle_group: string;
  sets: number;
  repetitions: number;
  duration_mins: number;
  estimated_calories: number;
}

export interface BMIAnalysis {
  bmi: number;
  category: string;
  recommendation: string;
}

export interface WeightPrediction {
  predicted_weight_30_days: number;
  predicted_weight_60_days: number;
  predicted_weight_90_days: number;
}

export interface RecoveryRecommendation {
  recovery_recommendation: string;
  rest_hours: number;
  hydration_liters: number;
  stretches: string[];
}

// ─── Attendance APIs ──────────────────────────────────────────────────────────
export async function fetchAllAttendance(): Promise<AttendanceRecord[]> {
  const res = await fetch(`${BASE_URL}/attendance`);
  if (!res.ok) throw new Error('Failed to fetch attendance');
  return res.json();
}

export async function fetchUserAttendance(userId: number): Promise<AttendanceRecord[]> {
  const res = await fetch(`${BASE_URL}/attendance/${userId}`);
  if (!res.ok) throw new Error('Failed to fetch user attendance');
  return res.json();
}

export async function checkIn(userId: number): Promise<{ message: string; time: string }> {
  const res = await fetch(`${BASE_URL}/attendance/check-in`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId }),
  });
  if (!res.ok) throw new Error('Check-in failed');
  return res.json();
}

// ─── User APIs ────────────────────────────────────────────────────────────────
export async function fetchMembers(): Promise<UserRecord[]> {
  const res = await fetch(`${BASE_URL}/users/members`);
  if (!res.ok) throw new Error('Failed to fetch members');
  return res.json();
}

export async function loginUser(email: string, password: string): Promise<UserRecord> {
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Login failed');
  return res.json();
}

// ─── ML APIs ──────────────────────────────────────────────────────────────────
export async function getWorkoutRecommendation(
  age: number, gender: string, weight: number, height: number,
  bmi: number, goal: string, experience: string
): Promise<WorkoutRecommendation> {
  const res = await fetch(`${ML_URL}/workout-recommendation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ age, gender, weight, height, bmi, goal, experience }),
  });
  if (!res.ok) throw new Error('ML request failed');
  return res.json();
}

export async function getBMIAnalysis(weight: number, height: number): Promise<BMIAnalysis> {
  const res = await fetch(`${ML_URL}/bmi-analysis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ weight, height }),
  });
  if (!res.ok) throw new Error('BMI analysis failed');
  return res.json();
}

export async function getWeightPrediction(
  previousWeights: number[], workoutFrequency: number,
  caloriesIntake: number, goal: string
): Promise<WeightPrediction> {
  const res = await fetch(`${ML_URL}/weight-prediction`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      previous_weights: previousWeights,
      workout_frequency: workoutFrequency,
      calories_intake: caloriesIntake,
      goal,
    }),
  });
  if (!res.ok) throw new Error('Weight prediction failed');
  return res.json();
}

export async function getRecoveryRecommendation(prompt: string): Promise<RecoveryRecommendation> {
  const res = await fetch(`${ML_URL}/recovery-recommendation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!res.ok) throw new Error('Recovery recommendation failed');
  return res.json();
}
