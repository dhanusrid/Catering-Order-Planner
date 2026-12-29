package com.cateringplanner.service.impl;

import com.cateringplanner.dto.CategoryRequest;
import com.cateringplanner.dto.CategoryResponse;
import com.cateringplanner.entity.FoodCategory;
import com.cateringplanner.exception.DuplicateResourceException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.FoodCategoryRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    private final FoodCategoryRepository categoryRepository;
    private final FoodItemRepository foodItemRepository;

    @Override
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {
        String name = request.getName().trim();
        if (categoryRepository.existsByNameIgnoreCase(name)) {
            throw new DuplicateResourceException("Category '" + name + "' already exists");
        }

        FoodCategory category = FoodCategory.builder()
                .name(name)
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .build();

        return toResponse(categoryRepository.save(category));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryResponse getCategoryById(Long id) {
        FoodCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodCategory", "id", id));
        return toResponse(category);
    }

    @Override
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {
        FoodCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodCategory", "id", id));

        String name = request.getName().trim();
        if (categoryRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new DuplicateResourceException("Another category with name '" + name + "' already exists");
        }

        category.setName(name);
        category.setDescription(request.getDescription());
        category.setImageUrl(request.getImageUrl());

        return toResponse(categoryRepository.save(category));
    }

    @Override
    @Transactional
    public void deleteCategory(Long id) {
        FoodCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodCategory", "id", id));
        if (foodItemRepository.countByCategoryId(id) > 0) {
            throw new DuplicateResourceException("Cannot delete category that contains food items");
        }
        categoryRepository.delete(category);
    }

    private CategoryResponse toResponse(FoodCategory category) {
        long count = foodItemRepository.countByCategoryId(category.getId());
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .imageUrl(category.getImageUrl())
                .itemCount(count)
                .createdAt(category.getCreatedAt())
                .build();
    }
}
