package com.study.fitlife.entities;
import java.time.LocalDateTime;import jakarta.persistence.*;import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor @Table(name="trainer_requests",uniqueConstraints=@UniqueConstraint(columnNames={"user_id","trainer_id"})) public class TrainerRequest{@Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;@ManyToOne @JoinColumn(name="user_id",nullable=false) private User user;@ManyToOne @JoinColumn(name="trainer_id",nullable=false) private Trainer trainer;private String status;private LocalDateTime createdAt;}
