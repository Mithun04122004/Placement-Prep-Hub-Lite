package com.placementprep.controller;

import com.placementprep.entity.UserProfile;
import com.placementprep.repository.UserProfileRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final UserProfileRepository profileRepository;

    public ProfileController(UserProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    @GetMapping
    public UserProfile getProfile() {
        return profileRepository.findTopByOrderByIdAsc()
                .orElseGet(UserProfile::new);
    }

    @PutMapping
    public UserProfile saveProfile(@RequestBody UserProfile request) {
        UserProfile profile = profileRepository.findTopByOrderByIdAsc()
                .orElseGet(UserProfile::new);
        profile.setFullName(request.getFullName().trim());
        profile.setEmail(request.getEmail().trim());
        profile.setCollege(request.getCollege().trim());
        profile.setDepartment(request.getDepartment().trim());
        return profileRepository.save(profile);
    }
}
