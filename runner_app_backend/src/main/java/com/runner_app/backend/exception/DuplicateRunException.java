package com.runner_app.backend.exception;

public class DuplicateRunException extends RuntimeException {

    public DuplicateRunException(String message) {
        super(message);
    }
}