package com.study.fitlife.dtos;
import java.time.LocalDate;import lombok.*;
@Data @NoArgsConstructor @AllArgsConstructor public class TrainerLeaveRequestDto{private Long id;private Long trainerId;private LocalDate leaveDate;private String reason;private String status;}
