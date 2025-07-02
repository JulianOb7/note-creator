package com.example.backend.repository;

import com.example.backend.model.Entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;

public interface lNoteRepository extends JpaRepository<Note, Long> {
}
