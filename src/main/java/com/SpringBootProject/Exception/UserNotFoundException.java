package com.SpringBootProject.Exception;

public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {

        super("User not Found");
    }
}
