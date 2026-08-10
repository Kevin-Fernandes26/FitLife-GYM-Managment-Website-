package com.study.fitlife.repositories;
import java.util.*;import org.springframework.data.jpa.repository.JpaRepository;import com.study.fitlife.entities.TrainerLeaveRequest;
public interface TrainerLeaveRequestRepository extends JpaRepository<TrainerLeaveRequest,Long>{List<TrainerLeaveRequest> findByTrainerId(Long id);}
