package com.gym.backend.controller;

import com.gym.backend.model.Attendance;
import com.gym.backend.model.User;
import com.gym.backend.repository.AttendanceRepository;
import com.gym.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.time.format.DateTimeFormatter;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/check-in")
    public ResponseEntity<?> checkIn(@RequestBody Map<String, Long> payload) {
        Long userId = payload.get("userId");
        if (userId == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "userId is required"));
        }

        Optional<User> userOpt = userRepository.findById(userId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Attendance attendance = Attendance.builder()
                .user(userOpt.get())
                .status("PRESENT")
                .build();
        
        attendanceRepository.save(attendance);
        
        return ResponseEntity.ok(Map.of("message", "Check-in successful", "time", attendance.getCheckInTime()));
    }

    @GetMapping("/{userId}")
    public ResponseEntity<?> getUserAttendance(@PathVariable Long userId) {
        List<Attendance> history = attendanceRepository.findByUserIdOrderByCheckInTimeDesc(userId);
        
        List<Map<String, String>> result = history.stream().map(a -> Map.of(
                "date", a.getCheckInTime().toLocalDate().toString(),
                "time", a.getCheckInTime().format(DateTimeFormatter.ofPattern("hh:mm a")),
                "status", a.getStatus()
        )).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    @GetMapping
    public ResponseEntity<?> getAllAttendance() {
        List<Attendance> history = attendanceRepository.findAllByOrderByCheckInTimeDesc();
        
        List<Map<String, String>> result = history.stream().map(a -> Map.of(
                "userName", a.getUser().getFirstName() + " " + a.getUser().getLastName(),
                "date", a.getCheckInTime().toLocalDate().toString(),
                "time", a.getCheckInTime().format(DateTimeFormatter.ofPattern("hh:mm a")),
                "status", a.getStatus()
        )).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }
}
