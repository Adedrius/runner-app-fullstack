
package com.runner_app.backend.service;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.time.Duration;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.runner_app.backend.exception.DuplicateRunException;
import com.runner_app.backend.exception.RunNotFoundException;
import com.runner_app.backend.model.EasyRun;
import com.runner_app.backend.model.Run;
import com.runner_app.backend.repository.RunRepository;

class RunServiceTest {

    private RunRepository runRepository;
    private RunService runService;
    private Run run;

    @BeforeEach
    void setUp() {
        runRepository = mock(RunRepository.class);
        runService = new RunService(runRepository);

        run = new EasyRun(1, 10.0, Duration.ofMinutes(50), 145, LocalDate.of(2026, 11, 22), 4);
    }

    // Verifies that a valid run is saved.
    @Test
    void testAddRunSuccessfully() {
    	
        when(runRepository.existsById(1)).thenReturn(false);
        when(runRepository.save(run)).thenReturn(run);

        Run result = runService.addRun(run);

        assertSame(run, result);
        verify(runRepository).existsById(1);
        verify(runRepository).save(run);
        
    }

    // Verifies that a null run is rejected.
    @Test
    void testAddRunWithNull() {
        IllegalArgumentException exception = assertThrows(IllegalArgumentException.class,() -> runService.addRun(null));

        assertEquals("The run cannot be null.", exception.getMessage());
        verifyNoInteractions(runRepository);
    }

    // Verifies that duplicate run IDs are rejected.
    @Test
    void testAddRunWithDuplicateId() {
        when(runRepository.existsById(1)).thenReturn(true);

        assertThrows(DuplicateRunException.class,() -> runService.addRun(run));

        verify(runRepository, never()).save(any(Run.class));
    }

    // Verifies that all stored runs are retrieved.
    @Test
    void testGetAllRuns() {
        when(runRepository.findAll()).thenReturn(List.of(run));

        List<Run> results = runService.getAllRuns();

        assertEquals(1, results.size());
        assertSame(run, results.get(0));
        verify(runRepository).findAll();
    }

    // Verifies that an existing run is found by ID.
    @Test
    void testGetRunByIdSuccessfully() {
        when(runRepository.findById(1)).thenReturn(Optional.of(run));

        Run result = runService.getRunById(1);

        assertSame(run, result);
        verify(runRepository).findById(1);
    }

    // Verifies that invalid run IDs are rejected.
    @Test
    void testGetRunByIdWithInvalidId() {
        assertThrows(IllegalArgumentException.class,() -> runService.getRunById(-1));

        verifyNoInteractions(runRepository);
    }

    // Verifies that a missing run throws an exception.
    @Test
    void testGetRunByIdNotFound() {
        when(runRepository.findById(99)).thenReturn(Optional.empty());

        assertThrows(RunNotFoundException.class,() -> runService.getRunById(99));

        verify(runRepository).findById(99);
    }

    // Verifies that runs can be searched by date.
    @Test
    void testGetRunsByDateSuccessfully() {
        LocalDate date = LocalDate.of(2026, 11, 22);
        when(runRepository.findByDate(date)).thenReturn(List.of(run));

        List<Run> results = runService.getRunsByDate(date);

        assertEquals(1, results.size());
        assertSame(run, results.get(0));
        verify(runRepository).findByDate(date);
    }

    // Verifies that a null search date is rejected.
    @Test
    void testGetRunsByDateWithNull() {
        assertThrows(IllegalArgumentException.class,() -> runService.getRunsByDate(null));

        verifyNoInteractions(runRepository);
    }

    // Verifies that future search dates are rejected.
    @Test
    void testGetRunsByDateWithFutureDate() {
        LocalDate futureDate = LocalDate.now().plusDays(1);

        assertThrows(IllegalArgumentException.class,() -> runService.getRunsByDate(futureDate));

        verifyNoInteractions(runRepository);
    }

    // Verifies that an existing run can be deleted.
    @Test
    void testDeleteRunSuccessfully() {
        when(runRepository.existsById(1)).thenReturn(true);

        runService.deleteRunById(1);

        verify(runRepository).existsById(1);
        verify(runRepository).deleteById(1);
    }

    // Verifies that invalid deletion IDs are rejected.
    @Test
    void testDeleteRunWithInvalidId() {
        assertThrows(IllegalArgumentException.class,() -> runService.deleteRunById(-1));

        verifyNoInteractions(runRepository);
    }

    // Verifies that deleting a missing run is rejected.
    @Test
    void testDeleteRunNotFound() {
        when(runRepository.existsById(99)).thenReturn(false);

        assertThrows(RunNotFoundException.class,() -> runService.deleteRunById(99));

        verify(runRepository, never()).deleteById(anyInt());
    }
}
