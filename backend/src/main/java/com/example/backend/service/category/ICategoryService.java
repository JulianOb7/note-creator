package com.example.backend.service.category;

import com.example.backend.model.DTO.CategoryResponseDTO;
import com.example.backend.model.Entity.Category;

import java.util.List;

public interface ICategoryService {
    List<Category> findAllById(List<Long> ids);


    List<CategoryResponseDTO> getAll();
}
