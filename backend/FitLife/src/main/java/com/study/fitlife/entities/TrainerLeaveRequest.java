package com.study.fitlife.entities;
import java.time.*;import jakarta.persistence.*;import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor @Table(name="trainer_leave_requests") public class TrainerLeaveRequest{@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;@ManyToOne @JoinColumn(name="trainer_id",nullable=false) private Trainer trainer;private LocalDate leaveDate;private String reason;private String status;}
