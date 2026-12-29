package com.cateringplanner.repository;

import com.cateringplanner.entity.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
    List<FoodItem> findByCategoryId(Long categoryId);
    long countByCategoryId(Long categoryId);

    @Query("SELECT f FROM FoodItem f JOIN FETCH f.category c WHERE " +
            "(:search IS NULL OR LOWER(f.foodName) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(f.description) LIKE LOWER(CONCAT('%', :search, '%'))) AND " +
            "(:categoryId IS NULL OR c.id = :categoryId) AND " +
            "(:available IS NULL OR f.available = :available) AND " +
            "(:isVeg IS NULL OR f.isVeg = :isVeg) " +
            "ORDER BY f.id ASC")
    List<FoodItem> findWithFilters(@Param("search") String search,
                                   @Param("categoryId") Long categoryId,
                                   @Param("available") Boolean available,
                                   @Param("isVeg") Boolean isVeg);
}
