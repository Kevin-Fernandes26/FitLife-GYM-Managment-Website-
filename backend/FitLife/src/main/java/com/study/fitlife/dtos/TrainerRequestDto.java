package com.study.fitlife.dtos;

import com.study.fitlife.entities.User;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TrainerRequestDto {
    private Long id;
    private Long userId;
    private Long trainerId;
    private String status;

    // Returned only for trainer-authorized request/member lists.  The User
    // password is write-only, so it is never exposed in this response.
    private User user;
}
