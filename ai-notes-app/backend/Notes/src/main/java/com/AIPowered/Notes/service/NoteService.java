package com.AIPowered.Notes.service;

import com.AIPowered.Notes.Repositery.NoteRepository;
import com.AIPowered.Notes.model.Note;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NoteService {

    @Autowired
    NoteRepository noteRepository;

    @Autowired
    AISearchService aiSearchService;

    public Note create(Note note){

        List<Double> embedding =
                aiSearchService.createEmbedding(note.getContent());

        note.setEmbedding(embedding.toString());

        return noteRepository.save(note);
    }

    public List<Note> getNotes(Long userId){
        return noteRepository.findByUserId(userId);
    }

    public void delete(Long id){
        noteRepository.deleteById(id);
    }
    public List<Note> search(String query){

        List<Double> queryVector =
                aiSearchService.createEmbedding(query);

        List<Note> notes = noteRepository.findAll();

        return notes.stream()
                .sorted((a,b)->{

                    double sim1 = cosineSimilarity(
                            parse(a.getEmbedding()), queryVector);

                    double sim2 = cosineSimilarity(
                            parse(b.getEmbedding()), queryVector);

                    return Double.compare(sim2, sim1);

                })
                .limit(5)
                .toList();
    }
    private List<Double> parse(String embedding){

        embedding = embedding.replace("[","")
                .replace("]","");

        String[] parts = embedding.split(",");

        List<Double> vector = new ArrayList<>();

        for(String p : parts){
            vector.add(Double.parseDouble(p.trim()));
        }

        return vector;
    }
    public double cosineSimilarity(List<Double> a, List<Double> b){

        double dot=0,normA=0,normB=0;

        for(int i=0;i<a.size();i++){
            dot+=a.get(i)*b.get(i);
            normA+=a.get(i)*a.get(i);
            normB+=b.get(i)*b.get(i);
        }

        return dot/(Math.sqrt(normA)*Math.sqrt(normB));
    }

}




