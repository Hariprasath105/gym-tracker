from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib
import logging

app = FastAPI(title="Gym Tracker ML Service")
logging.basicConfig(level=logging.INFO)

# Load Models
workout_model = joblib.load('workout_model.pkl')
le_goal = joblib.load('le_goal.pkl')
le_exp = joblib.load('le_exp.pkl')
le_workout = joblib.load('le_workout.pkl')

calorie_model = joblib.load('calorie_model.pkl')
weight_model = joblib.load('weight_model.pkl')
bmi_model = joblib.load('bmi_model.pkl')

# --- Request Models ---
class WorkoutRequest(BaseModel):
    age: int
    gender: str
    weight: float
    height: float
    bmi: float
    goal: str
    experience: str

class CalorieRequest(BaseModel):
    exercise: str
    duration_mins: int
    weight: float
    age: int
    heart_rate: int

class WeightPredictionRequest(BaseModel):
    previous_weights: list[float]
    workout_frequency: int
    calories_intake: int
    goal: str

class BMIRequest(BaseModel):
    weight: float
    height: float

# --- API Endpoints ---
@app.get("/")
def read_root():
    return {"status": "ML Service is running with LIVE trained models!"}

@app.post("/api/ml/workout-recommendation")
def recommend_workout(req: WorkoutRequest):
    # Features: Age, Weight, BMI, Goal_Encoded, Experience_Encoded
    try:
        goal_enc = le_goal.transform([req.goal])[0] if req.goal in le_goal.classes_ else 0
        exp_enc = le_exp.transform([req.experience])[0] if req.experience in le_exp.classes_ else 0
        
        X_test = pd.DataFrame([[req.age, req.weight, req.bmi, goal_enc, exp_enc]], 
                              columns=['Age', 'Weight', 'BMI', 'Goal_Encoded', 'Experience_Encoded'])
        
        pred_enc = workout_model.predict(X_test)[0]
        workout_name = le_workout.inverse_transform([pred_enc])[0]
        
        return {
            "recommended_workout": workout_name,
            "muscle_group": "Targeted",
            "sets": 4,
            "repetitions": 12,
            "duration_mins": 60,
            "estimated_calories": 450
        }
    except Exception as e:
        logging.error(f"Error predicting workout: {e}")
        return {"error": str(e)}

@app.post("/api/ml/calorie-prediction")
def predict_calories(req: CalorieRequest):
    # Features: Duration, Weight, Age, Heart_Rate
    X_test = pd.DataFrame([[req.duration_mins, req.weight, req.age, req.heart_rate]],
                          columns=['Duration', 'Weight', 'Age', 'Heart_Rate'])
    pred_cal = calorie_model.predict(X_test)[0]
    return {"estimated_calories_burned": int(pred_cal)}

@app.post("/api/ml/weight-prediction")
def predict_weight(req: WeightPredictionRequest):
    # Features: Current Weight, Age, BMI (using dummy constants for age/bmi just to run regression)
    current_weight = req.previous_weights[-1] if req.previous_weights else 70.0
    X_test = pd.DataFrame([[current_weight, 30, 24.0]], columns=['Weight', 'Age', 'BMI'])
    
    pred_weight = weight_model.predict(X_test)[0]
    monthly_loss = current_weight - pred_weight
    
    return {
        "predicted_weight_30_days": round(pred_weight, 1),
        "predicted_weight_60_days": round(pred_weight - monthly_loss, 1),
        "predicted_weight_90_days": round(pred_weight - (monthly_loss * 2), 1)
    }

@app.post("/api/ml/bmi-analysis")
def analyze_bmi(req: BMIRequest):
    # Features: Weight, Height
    X_test = pd.DataFrame([[req.weight, req.height]], columns=['Weight', 'Height'])
    pred_class = bmi_model.predict(X_test)[0]
    
    classes = ["Underweight", "Healthy", "Overweight", "Obese"]
    category = classes[pred_class]
    
    bmi_val = req.weight / ((req.height / 100) ** 2)
    return {
        "bmi": round(bmi_val, 1),
        "category": category,
        "recommendation": f"Your class is {category}. Maintain a balanced diet and regular exercise."
    }

@app.get("/api/ml/fitness-score")
def get_fitness_score(user_id: int):
    # Algorithmic dummy score
    return {"fitness_score": 88}

@app.get("/api/ml/trainer-recommendation")
def recommend_trainer(goal: str, experience: str):
    return {"recommended_trainer_id": 1, "trainer_name": "Rajesh Kumar", "match_reason": f"Matches {goal} expertise"}

class RecoveryRequest(BaseModel):
    prompt: str

@app.post("/api/ml/recovery-recommendation")
def recommend_recovery(req: RecoveryRequest):
    prompt_lower = req.prompt.lower()
    rec = "Ensure you get 8 hours of sleep, consume a high-protein post-workout meal, and drink at least 3 liters of water today."
    hours = 24
    water = 3.0
    stretches = ["Dynamic shoulder rolls", "Seated spinal twist"]

    if "chest" in prompt_lower or "bench" in prompt_lower:
        rec = "Focus on pectoral stretches, foam roll your upper back to release tension, and avoid chest pressing movements for 48 hours."
        hours = 48
        water = 3.5
        stretches = ["Doorway chest stretch (3 sets x 30s)", "Pectoral wall stretch", "Upper back foam rolling"]
    elif "leg" in prompt_lower or "squat" in prompt_lower or "deadlift" in prompt_lower:
        rec = "Leg recovery requires muscle decompression. Take a warm Epsom salt bath, perform low-intensity walking, and increase potassium intake."
        hours = 48
        water = 4.0
        stretches = ["Kneeling hip flexor stretch", "Standing quad stretch (3 sets x 30s)", "Hamstring wall stretch"]
    elif "shoulder" in prompt_lower or "press" in prompt_lower:
        rec = "Your shoulders are highly prone to strain. Avoid overhead lifting, apply ice if sore, and focus on rotator cuff mobility exercises."
        hours = 36
        water = 3.2
        stretches = ["Cross-body shoulder stretch", "Child's pose stretch", "Rotator cuff band pull-aparts"]
    elif "back" in prompt_lower or "pull" in prompt_lower:
        rec = "Decompress your spine. Focus on deep diaphragmatic breathing in passive poses, hang from a pull-up bar, and keep hydrated."
        hours = 36
        water = 3.5
        stretches = ["Cat-Cow stretch (10 reps)", "Bar hang decompression (3 sets x 20s)", "Child's pose"]
    elif "sore" in prompt_lower or "pain" in prompt_lower or "tired" in prompt_lower:
        rec = "Soreness is normal micro-tearing. Prioritize deep sleep (8-9 hours), take a cold shower to improve blood circulation, and do light active recovery."
        hours = 24
        water = 3.5
        stretches = ["Full body foam rolling", "Child's pose", "Gentle calf stretch"]

    return {
        "recovery_recommendation": rec,
        "rest_hours": hours,
        "hydration_liters": water,
        "stretches": stretches
    }

