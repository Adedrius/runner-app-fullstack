package com.runner_app.backend.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.runner_app.backend.model.Run;

public interface RunRepository extends JpaRepository<Run, Integer> {

    // Retrieves all runs recorded on a specific date.
    List<Run> findByDate(LocalDate date);

}