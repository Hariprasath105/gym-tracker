package com.gym.backend.controller;

import com.gym.backend.model.User;
import com.gym.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // Shared BCrypt encoder (cost factor 10)
    private static final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(10);

    // ─── Registration ───────────────────────────────────────────────────────────
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is already in use"));
        }
        // Hash the plain-text password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User savedUser = userRepository.save(user);
        // Never return the password hash to the client
        savedUser.setPassword("[PROTECTED]");
        return ResponseEntity.ok(savedUser);
    }

    // ─── Login ──────────────────────────────────────────────────────────────────
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String rawPassword = credentials.get("password");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (passwordEncoder.matches(rawPassword, user.getPassword())) {
                // Generate a simple session token (in production, use JWT library)
                String sessionToken = UUID.randomUUID().toString();
                // Return user details without the password hash
                user.setPassword("[PROTECTED]");
                return ResponseEntity.ok(Map.of(
                    "user", user,
                    "token", sessionToken,
                    "message", "Login successful"
                ));
            }
        }
        return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password"));
    }

    // ─── CRUD Operations ────────────────────────────────────────────────────────
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/members")
    public List<User> getMembers() {
        return userRepository.findByRole("MEMBER");
    }

    @GetMapping("/trainers")
    public List<User> getTrainers() {
        return userRepository.findByRole("TRAINER");
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(u -> { u.setPassword("[PROTECTED]"); return ResponseEntity.ok(u); })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        return userRepository.findById(id).map(user -> {
            if (userDetails.getFirstName() != null) user.setFirstName(userDetails.getFirstName());
            if (userDetails.getLastName() != null) user.setLastName(userDetails.getLastName());
            if (userDetails.getEmail() != null) user.setEmail(userDetails.getEmail());
            if (userDetails.getPhone() != null) user.setPhone(userDetails.getPhone());
            if (userDetails.getWeightKg() != null) user.setWeightKg(userDetails.getWeightKg());
            if (userDetails.getHeightCm() != null) user.setHeightCm(userDetails.getHeightCm());
            if (userDetails.getFitnessGoal() != null) user.setFitnessGoal(userDetails.getFitnessGoal());
            if (userDetails.getRole() != null) user.setRole(userDetails.getRole());
            // Only re-hash if a new plain-text password is provided
            if (userDetails.getPassword() != null && !userDetails.getPassword().equals("[PROTECTED]")) {
                user.setPassword(passwordEncoder.encode(userDetails.getPassword()));
            }
            User updated = userRepository.save(user);
            updated.setPassword("[PROTECTED]");
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "User deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
