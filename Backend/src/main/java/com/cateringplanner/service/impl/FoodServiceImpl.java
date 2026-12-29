package com.cateringplanner.service.impl;

import com.cateringplanner.dto.FoodItemRequest;
import com.cateringplanner.dto.FoodItemResponse;
import com.cateringplanner.entity.FoodCategory;
import com.cateringplanner.entity.FoodItem;
import com.cateringplanner.exception.DuplicateResourceException;
import com.cateringplanner.exception.ResourceNotFoundException;
import com.cateringplanner.repository.FoodCategoryRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.repository.OrderItemRepository;
import com.cateringplanner.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.RoundingMode;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FoodServiceImpl implements FoodService {

    private final FoodItemRepository foodItemRepository;
    private final FoodCategoryRepository categoryRepository;
    private final OrderItemRepository orderItemRepository;

    @Override
    @Transactional
    public FoodItemResponse createFoodItem(FoodItemRequest request) {
        FoodCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("FoodCategory", "id", request.getCategoryId()));

        FoodItem foodItem = FoodItem.builder()
                .foodName(request.getFoodName().trim())
                .description(request.getDescription())
                .category(category)
                .pricePerPerson(request.getPricePerPerson().setScale(2, RoundingMode.HALF_UP))
                .imageUrl(request.getImageUrl())
                .available(request.getAvailable() != null ? request.getAvailable() : true)
                .isVeg(request.getIsVeg() != null ? request.getIsVeg() : true)
                .popular(request.getPopular() != null ? request.getPopular() : false)
                .build();

        return toResponse(foodItemRepository.save(foodItem));
    }

    @Override
    @Transactional(readOnly = true)
    public List<FoodItemResponse> getAllFoodItems(String search, Long categoryId, Boolean available, Boolean isVeg) {
        String cleanSearch = (search != null && !search.isBlank()) ? search.trim() : null;
        return foodItemRepository.findWithFilters(cleanSearch, categoryId, available, isVeg)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public FoodItemResponse getFoodItemById(Long id) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem", "id", id));
        return toResponse(foodItem);
    }

    @Override
    @Transactional
    public FoodItemResponse updateFoodItem(Long id, FoodItemRequest request) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem", "id", id));

        FoodCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("FoodCategory", "id", request.getCategoryId()));

        foodItem.setFoodName(request.getFoodName().trim());
        foodItem.setDescription(request.getDescription());
        foodItem.setCategory(category);
        foodItem.setPricePerPerson(request.getPricePerPerson().setScale(2, RoundingMode.HALF_UP));
        foodItem.setImageUrl(request.getImageUrl());
        if (request.getAvailable() != null) {
            foodItem.setAvailable(request.getAvailable());
        }
        if (request.getIsVeg() != null) {
            foodItem.setIsVeg(request.getIsVeg());
        }
        if (request.getPopular() != null) {
            foodItem.setPopular(request.getPopular());
        }

        return toResponse(foodItemRepository.save(foodItem));
    }

    @Override
    @Transactional
    public FoodItemResponse updateAvailability(Long id, Boolean available) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem", "id", id));
        foodItem.setAvailable(Boolean.TRUE.equals(available));
        return toResponse(foodItemRepository.save(foodItem));
    }

    @Override
    @Transactional
    public void deleteFoodItem(Long id) {
        FoodItem foodItem = foodItemRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FoodItem", "id", id));
        if (orderItemRepository.existsByFoodItemId(id)) {
            throw new DuplicateResourceException("Cannot delete food item referenced in existing orders. Mark it unavailable instead.");
        }
        foodItemRepository.delete(foodItem);
    }

    private FoodItemResponse toResponse(FoodItem item) {
        return FoodItemResponse.builder()
                .id(item.getId())
                .foodName(item.getFoodName())
                .description(item.getDescription())
                .categoryId(item.getCategory().getId())
                .categoryName(item.getCategory().getName())
                .pricePerPerson(item.getPricePerPerson())
                .imageUrl(item.getImageUrl())
                .available(item.getAvailable())
                .isVeg(item.getIsVeg())
                .popular(item.getPopular())
                .createdAt(item.getCreatedAt())
                .build();
    }
}
