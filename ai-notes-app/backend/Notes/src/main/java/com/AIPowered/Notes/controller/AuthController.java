package com.AIPowered.Notes.controller;

import com.AIPowered.Notes.Repositery.UserRepository;
import com.AIPowered.Notes.model.User;
import com.AIPowered.Notes.security.JwtUtil;
import com.AIPowered.Notes.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    AuthService authService;

    @Autowired
    JwtUtil jwtUtil;

    @PostMapping("/register")
    public User register(@RequestBody User user){

        return authService.register(user);

    }

    @PostMapping("/login")
    public Map<String,String>  login(@RequestBody User user){

        User dbUser = authService.login(user.getEmail(), user.getPassword());


        String token = jwtUtil.generateToken(dbUser.getEmail());

        return Map.of("token", token);

//        return Map.of("token",token);

    }

}