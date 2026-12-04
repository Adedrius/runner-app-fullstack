package com.runner_app.backend.controller;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.runner_app.backend.service.RunService;
import com.runner_app.backend.exception.GlobalExceptionHandler;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.Duration;
import java.time.LocalDate;

import com.runner_app.backend.model.EasyRun;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.time.Duration;
import java.time.LocalDate;
import java.util.List;

import org.springframework.http.MediaType;

import com.runner_app.backend.exception.DuplicateRunException;
import com.runner_app.backend.exception.RunNotFoundException;
import com.runner_app.backend.model.EasyRun;
import com.runner_app.backend.model.TempoRun;
import com.runner_app.backend.model.IntervalRun;
import com.runner_app.backend.model.LongRun;

class RunControllerTest {

    private RunService runService;
    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        runService = mock(RunService.class);

        RunController runController = new RunController(runService);

        mockMvc = MockMvcBuilders.standaloneSetup(runController).setControllerAdvice(new GlobalExceptionHandler()).build();
    }
    
 // Verifies that GET /api/runs/{id} returns an existing run.
    @Test
    void testGetRunByIdSuccessfully() throws Exception {

        EasyRun run = new EasyRun(1, 10.0, Duration.ofMinutes(50), 145, LocalDate.of(2026, 11, 22), 4);

        when(runService.getRunById(1)).thenReturn(run);

        mockMvc.perform(get("/api/runs/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.runId").value(1))
                .andExpect(jsonPath("$.runType").value("Easy Run"))
                .andExpect(jsonPath("$.distance").value(10.0))
                .andExpect(jsonPath("$.averageHeartRate").value(145));

        verify(runService).getRunById(1);
    }
    

    // Verifies that GET /api/runs returns all saved runs.
    @Test
    void testGetAllRunsSuccessfully() throws Exception {

        EasyRun run = new EasyRun(1, 10.0, Duration.ofMinutes(50), 145,LocalDate.of(2026, 11, 22), 4);

        when(runService.getAllRuns()).thenReturn(List.of(run));

        mockMvc.perform(get("/api/runs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].runId").value(1))
                .andExpect(jsonPath("$[0].runType").value("Easy Run"));

        verify(runService).getAllRuns();
    }

    // Verifies that GET /api/runs returns an empty list.
    @Test
    void testGetAllRunsEmpty() throws Exception {

        when(runService.getAllRuns()).thenReturn(List.of());

        mockMvc.perform(get("/api/runs"))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));

        verify(runService).getAllRuns();
    }

    // Verifies that runs can be retrieved by date.
    @Test
    void testGetRunsByDateSuccessfully() throws Exception {

        LocalDate date = LocalDate.of(2026, 11, 22);

        EasyRun run = new EasyRun(1, 10.0, Duration.ofMinutes(50), 145, date, 4);

        when(runService.getRunsByDate(date)).thenReturn(List.of(run));

        mockMvc.perform(get("/api/runs/date/2026-11-22"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].runId").value(1))
                .andExpect(jsonPath("$[0].date").value("2026-11-22"));

        verify(runService).getRunsByDate(date);
    }

    // Verifies that a missing run returns HTTP 404.
    @Test
    void testGetRunByIdNotFound() throws Exception {

        when(runService.getRunById(99)).thenThrow(new RunNotFoundException("Run with ID 99 not found."));

        mockMvc.perform(get("/api/runs/99"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(
                        "Run with ID 99 not found."
                ));

        verify(runService).getRunById(99);
    }

    // Verifies that an invalid run ID returns HTTP 400.
    @Test
    void testGetRunByIdInvalid() throws Exception {

        when(runService.getRunById(-5)).thenThrow(new IllegalArgumentException("The run ID must be positive."));

        mockMvc.perform(get("/api/runs/-5"))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(
                        "The run ID must be positive."
                ));
    }

    // Verifies that a valid Easy Run returns HTTP 201.
    @Test
    void testAddEasyRunSuccessfully() throws Exception {

        EasyRun run = new EasyRun(1, 10.0, Duration.ofMinutes(50), 145,LocalDate.of(2026, 11, 22), 4);

        when(runService.addRun(any(EasyRun.class))).thenReturn(run);

        String json = 
        		
        		"""
                {
                    "runId": 1,
                    "distance": 10.0,
                    "duration": "PT50M",
                    "averageHeartRate": 145,
                    "date": "2026-11-22",
                    "effort": 4
                }
                
                """;

        mockMvc.perform(post("/api/runs/easy")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.runId").value(1))
                .andExpect(jsonPath("$.runType").value("Easy Run"));

        verify(runService).addRun(any(EasyRun.class));
    }

    // Verifies that a valid Tempo Run returns HTTP 201.
    @Test
    void testAddTempoRunSuccessfully() throws Exception {

        TempoRun run = new TempoRun( 2, 8.0, Duration.ofMinutes(40), 170,LocalDate.of(2026, 11, 22), 300);

        when(runService.addRun(any(TempoRun.class))).thenReturn(run);

        String json = """
                {
                    "runId": 2,
                    "distance": 8.0,
                    "duration": "PT40M",
                    "averageHeartRate": 170,
                    "date": "2026-11-22",
                    "tempoPaceInSeconds": 300
                }
                """;

        mockMvc.perform(post("/api/runs/tempo")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.runId").value(2))
                .andExpect(jsonPath("$.runType").value("Tempo Run"));

        verify(runService).addRun(any(TempoRun.class));
    }

    // Verifies that a valid Interval Run returns HTTP 201.
    @Test
    void testAddIntervalRunSuccessfully() throws Exception {

        IntervalRun run = new IntervalRun(3, 175, LocalDate.of(2026, 11, 22),5, Duration.ofMinutes(3),Duration.ofMinutes(2), 0.8, 0.2);

        when(runService.addRun(any(IntervalRun.class))).thenReturn(run);

        String json = """
                {
                    "runId": 3,
                    "averageHeartRate": 175,
                    "date": "2026-11-22",
                    "numIntervals": 5,
                    "intervalDuration": "PT3M",
                    "recoveryDuration": "PT2M",
                    "intervalDistance": 0.8,
                    "recoveryDistance": 0.2
                }
                """;

        mockMvc.perform(post("/api/runs/interval")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.runId").value(3))
                .andExpect(jsonPath("$.distance").value(5.0))
                .andExpect(jsonPath("$.duration").value("PT25M"));

        verify(runService).addRun(any(IntervalRun.class));
    }

    // Verifies that a valid Long Run returns HTTP 201.
    @Test
    void testAddLongRunSuccessfully() throws Exception {

        LongRun run = new LongRun( 4, 25.0, Duration.ofMinutes(135), 150,LocalDate.of(2026, 11, 22), 30.0);

        when(runService.addRun(any(LongRun.class))).thenReturn(run);

        String json = """
                {
                    "runId": 4,
                    "distance": 25.0,
                    "duration": "PT2H15M",
                    "averageHeartRate": 150,
                    "date": "2026-11-22",
                    "targetDistance": 30.0
                }
                """;

        mockMvc.perform(post("/api/runs/long")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.runId").value(4))
                .andExpect(jsonPath("$.runType").value("Long Run"));

        verify(runService).addRun(any(LongRun.class));
    }

    // Verifies that invalid request data returns HTTP 400.
    @Test
    void testAddEasyRunInvalidData() throws Exception {

        String json = 
        		
        		"""
                {
                    "runId": 5,
                    "distance": -10.0,
                    "duration": "PT50M",
                    "averageHeartRate": 250,
                    "date": "2026-11-22",
                    "effort": 15
                }
                
                """;

        mockMvc.perform(post("/api/runs/easy")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("distance:")
                ));

        verifyNoInteractions(runService);
    }

    // Verifies that duplicate run IDs return HTTP 409.
    @Test
    void testAddRunDuplicateId() throws Exception {

        when(runService.addRun(any(EasyRun.class))).thenThrow(new DuplicateRunException("A run with this run ID already exists in the records."));

        String json = """
                {
                    "runId": 1,
                    "distance": 10.0,
                    "duration": "PT50M",
                    "averageHeartRate": 145,
                    "date": "2026-11-22",
                    "effort": 4
                }
                """;

        mockMvc.perform(post("/api/runs/easy")
                .contentType(MediaType.APPLICATION_JSON)
                .content(json))
                .andExpect(status().isConflict())
                .andExpect(content().string(
                        "A run with this run ID already exists in the records."
                ));
    }

    // Verifies that deleting an existing run returns HTTP 204.
    @Test
    void testDeleteRunSuccessfully() throws Exception {

        mockMvc.perform(delete("/api/runs/1")).andExpect(status().isNoContent()).andExpect(content().string(""));

        verify(runService).deleteRunById(1);
    }

    // Verifies that deleting a missing run returns HTTP 404.
    @Test
    void testDeleteRunNotFound() throws Exception {

        doThrow(new RunNotFoundException("Run with ID 99 not found.")).when(runService).deleteRunById(99);

        mockMvc.perform(delete("/api/runs/99"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(
                        "Run with ID 99 not found."
                ));
    }

}