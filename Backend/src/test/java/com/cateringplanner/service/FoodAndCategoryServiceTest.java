package com.cateringplanner.service;

import com.cateringplanner.dto.CategoryRequest;
import com.cateringplanner.dto.CategoryResponse;
import com.cateringplanner.dto.FoodItemRequest;
import com.cateringplanner.dto.FoodItemResponse;
import com.cateringplanner.entity.FoodCategory;
import com.cateringplanner.entity.FoodItem;
import com.cateringplanner.repository.FoodCategoryRepository;
import com.cateringplanner.repository.FoodItemRepository;
import com.cateringplanner.repository.OrderItemRepository;
import com.cateringplanner.service.impl.CategoryServiceImpl;
import com.cateringplanner.service.impl.FoodServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class FoodAndCategoryServiceTest {

    @Mock
    private FoodCategoryRepository categoryRepository;
    @Mock
    private FoodItemRepository foodItemRepository;
    @Mock
    private OrderItemRepository orderItemRepository;

    @InjectMocks
    private CategoryServiceImpl categoryService;
    @InjectMocks
    private FoodServiceImpl foodService;

    @Test
    void createCategory_succeeds() {
        CategoryRequest req = CategoryRequest.builder()
                .name("Breakfast")
                .description("Morning dishes")
                .build();
        FoodCategory saved = FoodCategory.builder()
                .id(1L)
                .name("Breakfast")
                .description("Morning dishes")
                .build();

        when(categoryRepository.existsByNameIgnoreCase("Breakfast")).thenReturn(false);
        when(categoryRepository.save(any(FoodCategory.class))).thenReturn(saved);
        when(foodItemRepository.countByCategoryId(1L)).thenReturn(0L);

        CategoryResponse resp = categoryService.createCategory(req);
        assertEquals("Breakfast", resp.getName());
        assertEquals(1L, resp.getId());
    }

    @Test
    void createFoodItem_succeeds() {
        FoodCategory category = FoodCategory.builder().id(1L).name("Dinner").build();
        FoodItemRequest req = FoodItemRequest.builder()
                .foodName("Paneer Butter Masala")
                .categoryId(1L)
                .pricePerPerson(new BigDecimal("14.00"))
                .available(true)
                .isVeg(true)
                .build();

        FoodItem saved = FoodItem.builder()
                .id(10L)
                .foodName("Paneer Butter Masala")
                .category(category)
                .pricePerPerson(new BigDecimal("14.00"))
                .available(true)
                .isVeg(true)
                .popular(false)
                .build();

        when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
        when(foodItemRepository.save(any(FoodItem.class))).thenReturn(saved);

        FoodItemResponse resp = foodService.createFoodItem(req);
        assertEquals("Paneer Butter Masala", resp.getFoodName());
        assertEquals(new BigDecimal("14.00"), resp.getPricePerPerson());
        assertEquals("Dinner", resp.getCategoryName());
    }
}
