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
    
}