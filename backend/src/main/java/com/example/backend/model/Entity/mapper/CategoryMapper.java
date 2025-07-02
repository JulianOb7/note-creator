package com.example.backend.model.Entity.mapper;

import com.example.backend.model.DTO.CategoryResponseDTO;
import com.example.backend.model.Entity.Category;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CategoryMapper {
    List<CategoryResponseDTO> categoriesToCategoryResponseDTO(List<Category> categories);
}
