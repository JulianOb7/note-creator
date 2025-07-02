package com.example.backend.repository;

import com.example.backend.model.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface lCategoryRepository extends JpaRepository<Category, Long> {
}
