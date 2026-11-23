package com.runner_app.backend.service;

import org.springframework.stereotype.Service;
import com.runner_app.backend.repository.RunRepository;

import com.runner_app.backend.model.Run;

import java.util.List;

import java.time.LocalDate;

import com.runner_app.backend.exception.RunNotFoundException;

import com.runner_app.backend.exception.DuplicateRunException;

@Service
public class RunService {

    private final RunRepository runRepository;

    // Constructor dependency injection.
    public RunService(RunRepository runRepository) {
        this.runRepository = runRepository;
    }
    
    
    // Adds a run after checking that its ID is unique.
    public Run addRun(Run run) {

        if (run == null) {
            throw new IllegalArgumentException("The run cannot be null.");
        }

        if (runRepository.existsById(run.getRunId())) {
            throw new DuplicateRunException("A run with this run ID already exists in the records.");
        }

        return runRepository.save(run);
    }
    
    // Retrieves all runs stored in the database.
    public List<Run> getAllRuns() {
        return runRepository.findAll();
    }

    
    // Retrieves a run by its unique ID.
    public Run getRunById(int runId) {
        if (runId <= 0) {
            throw new IllegalArgumentException("The run ID must be positive.");
        }

        return runRepository.findById(runId).orElseThrow(() -> new RunNotFoundException("Run with ID " + runId + " not found."));
    }
    
    // Retrieves all runs recorded on a specific date.
    public List<Run> getRunsByDate(LocalDate date) {
        if (date == null || date.isAfter(LocalDate.now())) {
            throw new IllegalArgumentException("The date cannot be null or in the future.");
        }

        return runRepository.findByDate(date);
    }
    
    // Deletes a run using its unique ID.
    public void deleteRunById(int runId) {
        if (runId <= 0) {
            throw new IllegalArgumentException("The run ID must be positive.");
        }

        if (!runRepository.existsById(runId)) {
            throw new RunNotFoundException("Run with ID " + runId + " not found.");
        }

        runRepository.deleteById(runId);
    }
}
