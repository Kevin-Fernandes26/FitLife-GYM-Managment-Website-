package com.study.fitlife.controllers;

import java.time.LocalDateTime;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.study.fitlife.dtos.TrainerRequestDto;
import com.study.fitlife.entities.Trainer;
import com.study.fitlife.entities.TrainerRequest;
import com.study.fitlife.entities.User;
import com.study.fitlife.repositories.TrainerRepository;
import com.study.fitlife.repositories.TrainerRequestRepository;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.services.MembershipAccessService;
import com.study.fitlife.enums.FitnessLevel;

@RestController
@RequestMapping("/api/trainer-requests")
public class TrainerRequestController {
    @Autowired private TrainerRequestRepository requests;
    @Autowired private UserRepository users;
    @Autowired private TrainerRepository trainers;
    @Autowired private MembershipAccessService membershipAccess;
    private TrainerRequestDto dto(TrainerRequest request) {
        return new TrainerRequestDto(
                request.getId(),
                request.getUser().getId(),
                request.getTrainer().getId(),
                request.getStatus(),
                request.getUser());
    }

    @PostMapping
    public TrainerRequestDto create(@RequestBody TrainerRequestDto data) {
        membershipAccess.requireTrainerAccess();
        Long userId = membershipAccess.currentUserId();
        if (requests.findByUserIdAndTrainerId(userId, data.getTrainerId()).isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT, "Request already sent");
        User user = users.findById(userId).orElseThrow();
        Trainer trainer = trainers.findById(data.getTrainerId()).orElseThrow();
        return dto(requests.save(new TrainerRequest(null, user, trainer, "PENDING", LocalDateTime.now())));
    }
    @GetMapping("/trainer/{trainerId}")
    public List<TrainerRequestDto> forTrainer(@PathVariable Long trainerId) {
        membershipAccess.requireCurrentTrainer(trainerId);
        return requests.findByTrainerId(trainerId).stream().map(this::dto).toList();
    }
    @GetMapping("/trainer/{trainerId}/members")
    public List<TrainerRequestDto> members(@PathVariable Long trainerId) {
        membershipAccess.requireCurrentTrainer(trainerId);
        return requests.findByTrainerId(trainerId).stream().filter(item -> "ACCEPTED".equals(item.getStatus())).map(this::dto).toList();
    }
    @GetMapping("/my-members")
    public List<TrainerRequestDto> myMembers() {
        membershipAccess.requireTrainerAccess();
        Long userId = membershipAccess.currentUserId();
        Trainer trainer = trainers.findByUserId(userId).orElse(null);
        if (trainer == null) {
            // An administrator is allowed to view this management list even
            // though an administrator does not have a Trainer profile.
            membershipAccess.requireAdmin();
            return requests.findAll().stream()
                    .filter(item -> "ACCEPTED".equals(item.getStatus()))
                    .map(this::dto)
                    .toList();
        }
        return requests.findByTrainerId(trainer.getId())
                .stream()
                .filter(item -> "ACCEPTED".equals(item.getStatus()))
                .map(this::dto)
                .toList();
    }
    
    @GetMapping("/me")
    public ResponseEntity<TrainerRequestDto> mine() {
        Long userId = membershipAccess.currentUserId();
        return requests.findFirstByUserIdAndStatusOrderByCreatedAtDesc(userId, "ACCEPTED").map(item -> ResponseEntity.ok(dto(item))).orElse(ResponseEntity.noContent().build());
    }
    @GetMapping("/admin")
    public List<TrainerRequestDto> allForAdmin() {
        membershipAccess.requireAdmin();
        return requests.findAll().stream().map(this::dto).toList();
    }
    @PutMapping("/{id}")
    public TrainerRequestDto update(@PathVariable Long id, @RequestBody TrainerRequestDto data) {
        TrainerRequest request = requests.findById(id).orElseThrow();
        membershipAccess.requireCurrentTrainer(request.getTrainer().getId());
        if ("ACCEPTED".equals(data.getStatus())) {
            requests.findByUserIdAndStatus(request.getUser().getId(), "ACCEPTED").stream()
                    .filter(item -> !item.getId().equals(request.getId()))
                    .forEach(item -> { item.setStatus("REJECTED"); requests.save(item); });
        }
        request.setStatus(data.getStatus());
        return dto(requests.save(request));
    }
    @DeleteMapping("/{id}/member")
    public ResponseEntity<String> removeMember(@PathVariable Long id) {
        TrainerRequest request = requests.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trainer-member relationship not found."));
        membershipAccess.requireCurrentTrainer(request.getTrainer().getId());
        if (!"ACCEPTED".equals(request.getStatus())) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Trainer-member relationship not found.");
        requests.delete(request);
        return ResponseEntity.ok("Member removed from trainer.");
    }
    
    @PutMapping("/{id}/fitness-level")
    public ResponseEntity<String> updateMemberFitnessLevel(
            @PathVariable Long id,
            @RequestBody String fitnessLevel) {

        TrainerRequest request = requests.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Trainer-member relationship not found."
                        ));

        // Make sure this trainer actually owns this member
        membershipAccess.requireCurrentTrainer(request.getTrainer().getId());

        // Only accepted trainer-member relationships can be edited
        if (!"ACCEPTED".equals(request.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "This member is not assigned to you."
            );
        }

        User user = request.getUser();

        // Only allow the three valid fitness levels
        String level = fitnessLevel.replace("\"", "").trim().toUpperCase();

        if (!level.equals("BEGINNER")
                && !level.equals("INTERMEDIATE")
                && !level.equals("ADVANCED")) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid fitness level."
            );
        }

        user.setFitnessLevel(FitnessLevel.valueOf(level));
        users.save(user);

        return ResponseEntity.ok("Fitness level updated successfully.");
    }
    @DeleteMapping("/{id}/mine")
    public ResponseEntity<String> removeMyTrainer(@PathVariable Long id) {
        TrainerRequest request = requests.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Trainer relationship not found."));
        if (!request.getUser().getId().equals(membershipAccess.currentUserId())) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can remove only your own trainer.");
        requests.delete(request);
        return ResponseEntity.ok("Trainer removed successfully.");
    }
}
