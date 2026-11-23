package com.runner_app.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.runner_app.backend.dto.EasyRunRequest;
import com.runner_app.backend.model.EasyRun;
import com.runner_app.backend.model.Run;
import com.runner_app.backend.service.RunService;

import jakarta.validation.Valid;

import com.runner_app.backend.dto.TempoRunRequest;
import com.runner_app.backend.model.TempoRun;

import com.runner_app.backend.dto.IntervalRunRequest;
import com.runner_app.backend.model.IntervalRun;

import com.runner_app.backend.dto.LongRunRequest;
import com.runner_app.backend.model.LongRun;

@RestController
@RequestMapping("/api/runs")
public class RunController {

    private final RunService runService;

    // Constructor dependency injection.
    public RunController(RunService runService) {
        this.runService = runService;
    }

    // Adds a new Easy Run to the database.
    @PostMapping("/easy")
    public ResponseEntity<Run> addEasyRun(@Valid @RequestBody EasyRunRequest request) {

        EasyRun easyRun = new EasyRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.effort()
        );

        Run savedRun = runService.addRun(easyRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedRun);
    }
    
    // Adds a new Tempo Run to the database.
    @PostMapping("/tempo")
    public ResponseEntity<Run> addTempoRun(@Valid @RequestBody TempoRunRequest request) {

        TempoRun tempoRun = new TempoRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.tempoPaceInSeconds()
        );

        Run savedRun = runService.addRun(tempoRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedRun);
    }
    
    // Adds a new Interval Run to the database.
    @PostMapping("/interval")
    public ResponseEntity<Run> addIntervalRun(@Valid @RequestBody IntervalRunRequest request) {

        IntervalRun intervalRun = new IntervalRun(
                request.runId(),
                request.averageHeartRate(),
                request.date(),
                request.numIntervals(),
                request.intervalDuration(),
                request.recoveryDuration(),
                request.intervalDistance(),
                request.recoveryDistance()
        );

        Run savedRun = runService.addRun(intervalRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedRun);
    }
    
    // Adds a new Long Run to the database.
    @PostMapping("/long")
    public ResponseEntity<Run> addLongRun(@Valid @RequestBody LongRunRequest request) {

        LongRun longRun = new LongRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.targetDistance()
        );

        Run savedRun = runService.addRun(longRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedRun);
    }
    
}