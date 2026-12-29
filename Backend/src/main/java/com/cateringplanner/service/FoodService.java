package com.cateringplanner.service;

import com.cateringplanner.dto.FoodItemRequest;
import com.cateringplanner.dto.FoodItemResponse;

import java.util.List;

public interface FoodService {
    FoodItemResponse createFoodItem(FoodItemRequest request);
    List<FoodItemResponse> getAllFoodItems(String search, Long categoryId, Boolean available, Boolean isVeg);
    FoodItemResponse getFoodItemById(Long id);
    FoodItemResponse updateFoodItem(Long id, FoodItemRequest request);
    FoodItemResponse updateAvailability(Long id, Boolean available);
    void deleteFoodItem(Long id);
}
