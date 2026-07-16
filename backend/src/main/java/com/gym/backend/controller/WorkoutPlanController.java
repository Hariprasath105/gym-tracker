package com.gym.backend.controller;

import com.gym.backend.model.WorkoutPlan;
import com.gym.backend.repository.WorkoutPlanRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/workout-plans")
@CrossOrigin(origins = "*")
public class WorkoutPlanController {

    @Autowired
    private WorkoutPlanRepository workoutPlanRepository;

    @PostConstruct
    public void seedPlans() {
        if (workoutPlanRepository.count() == 0) {
            workoutPlanRepository.save(WorkoutPlan.builder()
                .name("Back & Biceps").day("Wednesday").color("#8b5cf6")
                .exercisesJson("[[\"Deadlift\",4,8,\"90s\",\"220\",\"kcal-blue\"],[\"Pull-ups\",3,10,\"60s\",\"140\",\"kcal-green\"],[\"Barbell Curl\",3,12,\"45s\",\"100\",\"kcal-org\"]]")
                .build());
            workoutPlanRepository.save(WorkoutPlan.builder()
                .name("Leg Day").day("Friday").color("#10b981")
                .exercisesJson("[[\"Squat\",4,10,\"90s\",\"260\",\"kcal-blue\"],[\"Leg Press\",3,12,\"60s\",\"190\",\"kcal-green\"],[\"Calf Raises\",4,20,\"30s\",\"80\",\"kcal-org\"]]")
                .build());
            workoutPlanRepository.save(WorkoutPlan.builder()
                .name("Chest Day").day("Monday").color("#3b82f6")
                .exercisesJson("[[\"Bench Press\",4,10,\"90s\",\"240\",\"kcal-blue\"],[\"Incline DB Press\",3,12,\"60s\",\"160\",\"kcal-green\"],[\"Cable Fly\",3,15,\"45s\",\"110\",\"kcal-org\"]]")
                .build());
        }
    }

    @GetMapping
    public List<WorkoutPlan> getAllPlans() {
        return workoutPlanRepository.findAll();
    }

    @PostMapping
    public WorkoutPlan createPlan(@RequestBody WorkoutPlan plan) {
        return workoutPlanRepository.save(plan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePlan(@PathVariable Long id, @RequestBody WorkoutPlan details) {
        return workoutPlanRepository.findById(id).map(plan -> {
            if (details.getName() != null) plan.setName(details.getName());
            if (details.getDay() != null) plan.setDay(details.getDay());
            if (details.getColor() != null) plan.setColor(details.getColor());
            if (details.getExercisesJson() != null) plan.setExercisesJson(details.getExercisesJson());
            return ResponseEntity.ok(workoutPlanRepository.save(plan));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlan(@PathVariable Long id) {
        if (workoutPlanRepository.existsById(id)) {
            workoutPlanRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
