import pandas as pd
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import xgboost as xgb
import joblib

print("Loading dataset...")
df = pd.read_csv('gym_members_data.csv')

# --- 1. Workout Recommendation Model (Classification) ---
print("Training Workout Recommendation Model...")
# Features: Age, Weight, BMI, Goal, Experience
# Encode categorical variables
le_goal = LabelEncoder()
df['Goal_Encoded'] = le_goal.fit_transform(df['Goal'])
le_exp = LabelEncoder()
df['Experience_Encoded'] = le_exp.fit_transform(df['Experience'])
le_workout = LabelEncoder()
df['Workout_Encoded'] = le_workout.fit_transform(df['Recommended_Workout'])

X_workout = df[['Age', 'Weight', 'BMI', 'Goal_Encoded', 'Experience_Encoded']]
y_workout = df['Workout_Encoded']

workout_model = RandomForestClassifier(n_estimators=50, random_state=42)
workout_model.fit(X_workout, y_workout)
joblib.dump(workout_model, 'workout_model.pkl')
joblib.dump(le_goal, 'le_goal.pkl')
joblib.dump(le_exp, 'le_exp.pkl')
joblib.dump(le_workout, 'le_workout.pkl')

# --- 2. Calorie Prediction Model (Regression - XGBoost) ---
print("Training Calorie Prediction Model...")
# Features: Duration, Weight, Age, Heart_Rate
X_cal = df[['Duration', 'Weight', 'Age', 'Heart_Rate']]
y_cal = df['Calories_Burned']

calorie_model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100)
calorie_model.fit(X_cal, y_cal)
joblib.dump(calorie_model, 'calorie_model.pkl')

# --- 3. Weight Prediction Model (Linear Regression) ---
print("Training Weight Prediction Model...")
# Features: Current Weight, Age, BMI
X_weight = df[['Weight', 'Age', 'BMI']]
y_weight = df['Weight_30_Days']

weight_model = LinearRegression()
weight_model.fit(X_weight, y_weight)
joblib.dump(weight_model, 'weight_model.pkl')

# --- 4. BMI Risk Classification (Decision Tree) ---
print("Training BMI Classification Model...")
def get_bmi_class(bmi):
    if bmi < 18.5: return 0 # Underweight
    elif bmi <= 24.9: return 1 # Healthy
    elif bmi <= 29.9: return 2 # Overweight
    else: return 3 # Obese

df['BMI_Class'] = df['BMI'].apply(get_bmi_class)
X_bmi = df[['Weight', 'Height']]
y_bmi = df['BMI_Class']

bmi_model = DecisionTreeClassifier(max_depth=4)
bmi_model.fit(X_bmi, y_bmi)
joblib.dump(bmi_model, 'bmi_model.pkl')

print("All models trained and saved successfully as .pkl files!")
