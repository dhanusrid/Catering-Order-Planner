package com.cateringplanner.controller;

import com.cateringplanner.dto.AvailabilityUpdateRequest;
import com.cateringplanner.dto.FoodItemRequest;
import com.cateringplanner.dto.FoodItemResponse;
import com.cateringplanner.service.FoodService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@RequiredArgsConstructor
@Tag(name = "Foods", description = "Food item management APIs")
public class FoodController {

    private final FoodService foodService;

    @GetMapping
    @Operation(summary = "Get all food items with optional search, category, availability, and veg filters")
    public ResponseEntity<List<FoodItemResponse>> getAllFoods(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Boolean available,
            @RequestParam(required = false) Boolean isVeg) {
        return ResponseEntity.ok(foodService.getAllFoodItems(search, categoryId, available, isVeg));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get food item by ID")
    public ResponseEntity<FoodItemResponse> getFoodById(@PathVariable Long id) {
        return ResponseEntity.ok(foodService.getFoodItemById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Add a new food item")
    public ResponseEntity<FoodItemResponse> createFood(@Valid @RequestBody FoodItemRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(foodService.createFoodItem(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update a food item")
    public ResponseEntity<FoodItemResponse> updateFood(@PathVariable Long id,
                                                       @Valid @RequestBody FoodItemRequest request) {
        return ResponseEntity.ok(foodService.updateFoodItem(id, request));
    }

    @PatchMapping("/{id}/availability")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @Operation(summary = "Update food item availability")
    public ResponseEntity<FoodItemResponse> updateAvailability(@PathVariable Long id,
                                                               @Valid @RequestBody AvailabilityUpdateRequest request) {
        return ResponseEntity.ok(foodService.updateAvailability(id, request.getAvailable()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a food item (ADMIN only)")
    public ResponseEntity<Void> deleteFood(@PathVariable Long id) {
        foodService.deleteFoodItem(id);
        return ResponseEntity.noContent().build();
    }
}
