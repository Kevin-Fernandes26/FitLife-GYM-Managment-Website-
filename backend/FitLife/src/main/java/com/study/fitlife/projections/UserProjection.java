package com.study.fitlife.projections;

import com.study.fitlife.enums.FitnessLevel;
import com.study.fitlife.enums.Gender;
import com.study.fitlife.enums.Goal;
import com.study.fitlife.enums.Role;

public interface UserProjection {

    Long getId();

    String getFirstName();

    String getLastName();

    String getEmail();

    String getPhone();

    Integer getAge();

    Double getHeight();

    Double getWeight();

    Gender getGender();

    FitnessLevel getFitnessLevel();

    Goal getGoal();

    Role getRole();

    Boolean getActive();

    String getProfileImage();
}