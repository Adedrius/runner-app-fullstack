package com.runner_app.backend.mapper;

import com.runner_app.backend.dto.RunResponse;
import com.runner_app.backend.model.Run;

public class RunMapper {

    // Converts a Run entity into a response DTO.
    public static RunResponse toResponse(Run run) {

        return new RunResponse(
                run.getRunId(),
                run.getRunType(),
                run.getDistance(),
                run.getDuration(),
                run.getAverageHeartRate(),
                run.getDate(),
                run.getRunSummary()
        );
    }
}