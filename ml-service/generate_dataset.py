import pandas as pd
import numpy as np
import random

# Generate synthetic data for 1000 gym members
np.random.seed(42)
random.seed(42)

num_samples = 1000

# Basic Member Info
ages = np.random.randint(18, 65, num_samples)
genders = np.random.choice(['Male', 'Female'], num_samples)
heights = np.random.normal(170, 10, num_samples) # cm
weights = np.random.normal(75, 15, num_samples) # kg
bmis = weights / ((heights / 100) ** 2)

goals = np.random.choice(['Muscle Gain', 'Weight Loss', 'Endurance', 'Flexibility'], num_samples)
experience = np.random.choice(['Beginner', 'Intermediate', 'Advanced'], num_samples)

# Workout specific
exercises = np.random.choice(['Bench Press', 'Squat', 'Deadlift', 'Running', 'Cycling', 'Yoga'], num_samples)
durations = np.random.randint(20, 90, num_samples) # minutes
heart_rates = np.random.randint(110, 180, num_samples)

# Target Variables
# Calories burned (Rough estimation formula)
calories_burned = (durations * (heart_rates / 100) * (weights / 70)).astype(int)

# Recommended Workout based on Goal and Experience
def recommend_workout(goal, exp):
    if goal == 'Muscle Gain':
        return 'Heavy Weightlifting' if exp == 'Advanced' else 'Basic Hypertrophy'
    elif goal == 'Weight Loss':
        return 'HIIT Cardio' if exp != 'Beginner' else 'Steady State Cardio'
    elif goal == 'Endurance':
        return 'Long Distance Running'
    else:
        return 'Yoga and Stretching'

recommended_workouts = [recommend_workout(g, e) for g, e in zip(goals, experience)]

# Weight after 30 days (simplified logic for regression)
weight_after_30 = weights + np.where(goals == 'Weight Loss', -np.random.normal(2, 0.5, num_samples), 
                                     np.where(goals == 'Muscle Gain', np.random.normal(1, 0.5, num_samples), 0))

# Create DataFrame
df = pd.DataFrame({
    'Age': ages,
    'Gender': genders,
    'Height': heights,
    'Weight': weights,
    'BMI': bmis,
    'Goal': goals,
    'Experience': experience,
    'Exercise': exercises,
    'Duration': durations,
    'Heart_Rate': heart_rates,
    'Calories_Burned': calories_burned,
    'Recommended_Workout': recommended_workouts,
    'Weight_30_Days': weight_after_30
})

df.to_csv('gym_members_data.csv', index=False)
print("Synthetic dataset generated successfully at gym_members_data.csv")
