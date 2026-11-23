package com.runner_app.backend.dto;

import java.time.Duration;
import java.time.LocalDate;

public record RunResponse(
        int runId,
        String runType,
        double distance,
        Duration duration,
        Integer averageHeartRate,
        LocalDate date,
        String runSummary
) {}