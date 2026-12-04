package com.runner_app.backend.mapper;

import java.time.Duration;

import com.runner_app.backend.dto.RunResponse;
import com.runner_app.backend.model.Run;
import com.runner_app.backend.model.EasyRun;
import com.runner_app.backend.model.TempoRun;
import com.runner_app.backend.model.IntervalRun;
import com.runner_app.backend.model.LongRun;

public class RunMapper {

    // Converts a Run entity into a response DTO.
    public static RunResponse toResponse(Run run) {

        Integer effort = null;
        Integer tempoPaceInSeconds = null;
        Integer numIntervals = null;
        Duration intervalDuration = null;
        Duration recoveryDuration = null;
        Double intervalDistance = null;
        Double recoveryDistance = null;
        Double targetDistance = null;

        // Map Easy Run properties.
        if (run instanceof EasyRun easyRun) {
            effort = easyRun.getEffort();
        }

        // Map Tempo Run properties.
        else if (run instanceof TempoRun tempoRun) {
            tempoPaceInSeconds = tempoRun.getTempoPaceInSeconds();
        }

        // Map Interval Run properties.
        else if (run instanceof IntervalRun intervalRun) {
            numIntervals = intervalRun.getNumIntervals();
            intervalDuration = intervalRun.getIntervalDuration();
            recoveryDuration = intervalRun.getRecoveryDuration();
            intervalDistance = intervalRun.getIntervalDistance();
            recoveryDistance = intervalRun.getRecoveryDistance();
        }

        // Map Long Run properties.
        else if (run instanceof LongRun longRun) {
            targetDistance = longRun.getTargetDistance();
        }

        return new RunResponse(
                run.getRunId(),
                run.getRunType(),
                run.getDistance(),
                run.getDuration(),
                run.getAverageHeartRate(),
                run.getDate(),
                run.getRunSummary(),
                effort,
                tempoPaceInSeconds,
                numIntervals,
                intervalDuration,
                recoveryDuration,
                intervalDistance,
                recoveryDistance,
                targetDistance
        );
    }
}