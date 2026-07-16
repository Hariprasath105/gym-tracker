package com.gym.backend.controller;

import com.gym.backend.model.MembershipPlan;
import com.gym.backend.repository.MembershipPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.annotation.PostConstruct;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin(origins = "*")
public class MembershipPlanController {

    @Autowired
    private MembershipPlanRepository planRepository;

    /** Seed default plans on first startup if the table is empty */
    @PostConstruct
    public void seedPlans() {
        if (planRepository.count() == 0) {
            planRepository.save(MembershipPlan.builder()
                .name("Basic").price(1500.0).duration("Monthly")
                .features("Gym Access,Locker,2 Group Classes").build());
            planRepository.save(MembershipPlan.builder()
                .name("Standard").price(2500.0).duration("Monthly")
                .features("Gym Access,Locker,5 Group Classes,1 PT Session").build());
            planRepository.save(MembershipPlan.builder()
                .name("Premium").price(4500.0).duration("Monthly")
                .features("Unlimited Access,Locker,All Classes,4 PT Sessions,Diet Plan").build());
        }
    }

    @GetMapping
    public List<MembershipPlan> getAllPlans() {
        return planRepository.findAll();
    }

    @PostMapping
    public MembershipPlan createPlan(@RequestBody MembershipPlan plan) {
        return planRepository.save(plan);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updatePlan(@PathVariable Long id, @RequestBody MembershipPlan details) {
        return planRepository.findById(id).map(plan -> {
            if (details.getName() != null) plan.setName(details.getName());
            if (details.getPrice() != null) plan.setPrice(details.getPrice());
            if (details.getDuration() != null) plan.setDuration(details.getDuration());
            if (details.getFeatures() != null) plan.setFeatures(details.getFeatures());
            return ResponseEntity.ok(planRepository.save(plan));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlan(@PathVariable Long id) {
        if (!planRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        planRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Plan deleted"));
    }
}
