package com.gym.backend.repository;

import com.gym.backend.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByUserIdOrderByCheckInTimeDesc(Long userId);
    List<Attendance> findAllByOrderByCheckInTimeDesc();
}
