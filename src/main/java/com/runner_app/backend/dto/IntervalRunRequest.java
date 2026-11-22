package com.runner_app.backend.dto;

import java.time.Duration;
import java.time.LocalDate;

import jakarta.validation.constraints.*;

public record IntervalRunRequest(
    @Positive
    int runId,

    @Min(80)
    @Max(230)
    Integer averageHeartRate,

    @NotNull
    @PastOrPresent
    LocalDate date,

    @Positive
    int numIntervals,

    @NotNull
    Duration intervalDuration,

    @NotNull
    Duration recoveryDuration,

    @Positive
    double intervalDistance,

    @PositiveOrZero
    double recoveryDistance
) {}