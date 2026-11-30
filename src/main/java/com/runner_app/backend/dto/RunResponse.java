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
        String runSummary,

        // Easy Run
        Integer effort,

        // Tempo Run
        Integer tempoPaceInSeconds,

        // Interval Run
        Integer numIntervals,
        Duration intervalDuration,
        Duration recoveryDuration,
        Double intervalDistance,
        Double recoveryDistance,

        // Long Run
        Double targetDistance
) {}