package com.AIPowered.Notes.controller;

import com.AIPowered.Notes.model.Note;
import com.AIPowered.Notes.service.AISearchService;
import com.AIPowered.Notes.service.NoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notes")
public class NoteController {

    @Autowired
    NoteService noteService;

    @Autowired
    AISearchService aiSearchService;

    @PostMapping
    public Note create(@RequestBody Note note){
        List<Double> vector =
                aiSearchService.createEmbedding(note.getContent());

        note.setEmbedding(vector.toString());
        return noteService.create(note);

    }

    @GetMapping("/{userId}")
    public List<Note> getNotes(@PathVariable Long userId){

        return noteService.getNotes(userId);

    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){

        noteService.delete(id);

    }
    @GetMapping("/search")
    public List<Note> search(@RequestParam String query){

        return noteService.search(query);
    }

}