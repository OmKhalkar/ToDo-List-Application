package com.TodoList.controller;

import com.TodoList.entity.User;
import com.TodoList.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins ="*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;


    @PostMapping("/signup")
    public User signup(@RequestBody User user) {
        User existing =userRepository.findByEmail(user.getEmail());

        if(existing!=null){
            throw new RuntimeException("Email already exists");
        }
        return userRepository.save(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody User user){
        User existing = userRepository.findByEmail(user.getEmail());
        if(existing != null && existing.getPassword().equals(user.getPassword())){
           return existing;
        }
        throw new RuntimeException("Invalid email or password");

    }


}
