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

import java.util.List;

import java.time.LocalDate;

import com.runner_app.backend.dto.RunResponse;
import com.runner_app.backend.mapper.RunMapper;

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
    public ResponseEntity<RunResponse> addEasyRun(@Valid @RequestBody EasyRunRequest request) {

        EasyRun easyRun = new EasyRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.effort()
        );

        Run savedRun = runService.addRun(easyRun);

        RunResponse response = RunMapper.toResponse(savedRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    // Adds a new Tempo Run to the database.
    @PostMapping("/tempo")
    public ResponseEntity<RunResponse> addTempoRun(@Valid @RequestBody TempoRunRequest request) {

        TempoRun tempoRun = new TempoRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.tempoPaceInSeconds()
        );

        Run savedRun = runService.addRun(tempoRun);

        RunResponse response = RunMapper.toResponse(savedRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    // Adds a new Interval Run to the database.
    @PostMapping("/interval")
    public ResponseEntity<RunResponse> addIntervalRun(@Valid @RequestBody IntervalRunRequest request) {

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

        RunResponse response = RunMapper.toResponse(savedRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    // Adds a new Long Run to the database.
    @PostMapping("/long")
    public ResponseEntity<RunResponse> addLongRun(@Valid @RequestBody LongRunRequest request) {

        LongRun longRun = new LongRun(
                request.runId(),
                request.distance(),
                request.duration(),
                request.averageHeartRate(),
                request.date(),
                request.targetDistance()
        );

        Run savedRun = runService.addRun(longRun);

        RunResponse response = RunMapper.toResponse(savedRun);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    
    // Retrieves all runs from the database.
    @GetMapping
    public ResponseEntity<List<RunResponse>> getAllRuns() {

        List<Run> runs = runService.getAllRuns();

        List<RunResponse> responses = runs.stream().map(RunMapper::toResponse).toList();

        return ResponseEntity.ok(responses);
    }
    
    // Retrieves a specific run using its ID.
    @GetMapping("/{id}")
    public ResponseEntity<RunResponse> getRunById(@PathVariable int id) {

        Run run = runService.getRunById(id);

        RunResponse response = RunMapper.toResponse(run);

        return ResponseEntity.ok(response);
    }
    
    // Retrieves all runs recorded on a specific date.
    @GetMapping("/date/{date}")
    public ResponseEntity<List<RunResponse>> getRunsByDate(@PathVariable LocalDate date) {

        List<Run> runs = runService.getRunsByDate(date);

        List<RunResponse> responses = runs.stream().map(RunMapper::toResponse).toList();

        return ResponseEntity.ok(responses);
    }
    
    // Deletes a run using its unique ID.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRunById(@PathVariable int id) {

        runService.deleteRunById(id);

        return ResponseEntity.noContent().build();
    }
    
}