package com.gym.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@RestController
@RequestMapping("/api/ml")
@CrossOrigin(origins = "*")
public class MlController {

    // URL of the Python FastAPI service
    private final String ML_SERVICE_URL = "http://127.0.0.1:8000/api/ml";
    
    // Note: In a real app, define a Bean for RestTemplate in config
    private RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/workout-recommendation")
    public ResponseEntity<?> getWorkoutRecommendation(@RequestBody Map<String, Object> requestData) {
        String url = ML_SERVICE_URL + "/workout-recommendation";
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestData, Map.class);
        return ResponseEntity.ok(response.getBody());
    }

    @PostMapping("/calorie-prediction")
    public ResponseEntity<?> predictCalories(@RequestBody Map<String, Object> requestData) {
        String url = ML_SERVICE_URL + "/calorie-prediction";
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestData, Map.class);
        return ResponseEntity.ok(response.getBody());
    }

    @PostMapping("/weight-prediction")
    public ResponseEntity<?> predictWeight(@RequestBody Map<String, Object> requestData) {
        String url = ML_SERVICE_URL + "/weight-prediction";
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestData, Map.class);
        return ResponseEntity.ok(response.getBody());
    }

    @PostMapping("/bmi-analysis")
    public ResponseEntity<?> analyzeBmi(@RequestBody Map<String, Object> requestData) {
        String url = ML_SERVICE_URL + "/bmi-analysis";
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestData, Map.class);
        return ResponseEntity.ok(response.getBody());
    }

    @PostMapping("/recovery-recommendation")
    public ResponseEntity<?> getRecoveryRecommendation(@RequestBody Map<String, Object> requestData) {
        String url = ML_SERVICE_URL + "/recovery-recommendation";
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestData, Map.class);
        return ResponseEntity.ok(response.getBody());
    }


    @GetMapping("/fitness-score")
    public ResponseEntity<?> getFitnessScore(@RequestParam Long userId) {
        String url = ML_SERVICE_URL + "/fitness-score?user_id=" + userId;
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return ResponseEntity.ok(response.getBody());
    }

    @GetMapping("/trainer-recommendation")
    public ResponseEntity<?> recommendTrainer(@RequestParam String goal, @RequestParam String experience) {
        String url = ML_SERVICE_URL + "/trainer-recommendation?goal=" + goal + "&experience=" + experience;
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return ResponseEntity.ok(response.getBody());
    }
}
