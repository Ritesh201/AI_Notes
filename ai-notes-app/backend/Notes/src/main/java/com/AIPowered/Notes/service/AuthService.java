package com.AIPowered.Notes.service;

import com.AIPowered.Notes.Repositery.UserRepository;
import com.AIPowered.Notes.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    UserRepository userRepository;

    public User register(User user){

        return userRepository.save(user);

    }

    public User login(String email,String password){

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if(!user.getPassword().equals(password)){
            throw new RuntimeException("Invalid password");
        }

        return user;
    }

}