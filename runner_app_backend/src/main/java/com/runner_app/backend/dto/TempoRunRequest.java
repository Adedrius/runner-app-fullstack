package com.runner_app.backend.dto;

import java.time.Duration;
import java.time.LocalDate;

import jakarta.validation.constraints.*;

public record TempoRunRequest(
    @Positive
    int runId,

    @Positive
    double distance,

    @NotNull
    Duration duration,

    @Min(80)
    @Max(230)
    Integer averageHeartRate,

    @NotNull
    @PastOrPresent
    LocalDate date,

    @Positive
    int tempoPaceInSeconds
) {}