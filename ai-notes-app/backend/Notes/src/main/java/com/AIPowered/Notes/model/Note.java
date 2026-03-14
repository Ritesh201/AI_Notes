package com.AIPowered.Notes.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name="notes")
public class Note {

    @Id
    @GeneratedValue
    private Long id;

    private String title;

    @Column(length = 5000)
    private String content;

    private Long userId;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String embedding;
}