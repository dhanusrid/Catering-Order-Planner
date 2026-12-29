package com.cateringplanner.config;

import com.cateringplanner.entity.*;
import com.cateringplanner.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Component
@ConditionalOnProperty(name = "app.seed.enabled", havingValue = "true", matchIfMissing = true)
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CustomerRepository customerRepository;
    private final FoodCategoryRepository categoryRepository;
    private final FoodItemRepository foodItemRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        seedUsers();
        seedCategoriesAndFoods();
    }

    private void seedUsers() {
        if (userRepository.count() > 0) {
            return;
        }
        log.info("Seeding default user accounts...");

        User admin = userRepository.save(User.builder()
                .name("Avery Sterling")
                .email("admin@catering.com")
                .password(passwordEncoder.encode("Admin123"))
                .phone("+1 (415) 555-0101")
                .role(Role.ADMIN)
                .title("Executive Operations Director")
                .active(true)
                .build());

        userRepository.save(User.builder()
                .name("Marco Rossi")
                .email("manager@catering.com")
                .password(passwordEncoder.encode("Manager123"))
                .phone("+1 (415) 555-0142")
                .role(Role.MANAGER)
                .title("Head Banquet Manager")
                .active(true)
                .build());

        User customerUser = userRepository.save(User.builder()
                .name("Eleanor Vance")
                .email("customer@catering.com")
                .password(passwordEncoder.encode("Customer123"))
                .phone("+1 (415) 890-2314")
                .role(Role.CUSTOMER)
                .title("Client Account")
                .active(true)
                .build());

        if (customerRepository.count() == 0) {
            customerRepository.save(Customer.builder()
                    .name("Eleanor Vance")
                    .email("customer@catering.com")
                    .phone("+1 (415) 890-2314")
                    .address("450 Montgomery St, Suite 1200, San Francisco, CA")
                    .type("Corporate")
                    .user(customerUser)
                    .build());
        }
        log.info("Default users seeded (admin: {})", admin.getEmail());
    }

    private void seedCategoriesAndFoods() {
        if (categoryRepository.count() > 0) {
            return;
        }
        log.info("Seeding default food categories and menu items...");

        FoodCategory breakfast = categoryRepository.save(FoodCategory.builder()
                .name("Breakfast")
                .description("Fresh South Indian tiffins, dosas, idlis, and morning catering spreads.")
                .build());
        FoodCategory lunch = categoryRepository.save(FoodCategory.builder()
                .name("Lunch")
                .description("Wholesome vegetarian meals, fragrant biryanis, fried rice, and hearty lunch combos.")
                .build());
        FoodCategory dinner = categoryRepository.save(FoodCategory.builder()
                .name("Dinner")
                .description("Rich evening curries, dum biryanis, freshly rolled breads, and banquet mains.")
                .build());
        FoodCategory snacks = categoryRepository.save(FoodCategory.builder()
                .name("Snacks")
                .description("Crispy starters, char-grilled tikkas, Manchurian, and coastal seafood bites.")
                .build());
        FoodCategory desserts = categoryRepository.save(FoodCategory.builder()
                .name("Desserts")
                .description("Warm cardamom-scented gulab jamun and creamy artisan ice cream scoops.")
                .build());
        FoodCategory beverages = categoryRepository.save(FoodCategory.builder()
                .name("Beverages")
                .description("Chilled Alphonso mango lassi, spiced masala chai, and refreshing fresh lime soda.")
                .build());

        List<FoodItem> items = List.of(
                food("Masala Dosa", "Crisp golden rice-lentil crepe filled with spiced potato masala, coconut chutney, and sambar.", breakfast, "9.50", true, true),
                food("Idli", "Fluffy steamed rice cakes paired with lentil sambar and freshly ground chutneys.", breakfast, "7.50", true, false),
                food("Poori", "Light, puffed golden whole-wheat breads served hot alongside spiced potato bhaji.", breakfast, "6.50", true, false),
                food("Veg Meals", "Traditional festive vegetarian feast with rice, sambar, rasam, kootu, poriyal, curd, papad, and sweet.", lunch, "16.00", true, true),
                food("Veg Biryani", "Aromatic long-grain basmati rice slow-cooked with seasonal vegetables and whole spices.", lunch, "13.00", true, true),
                food("Chicken Biryani", "Royal dum-cooked basmati rice layered with marinated tender chicken, saffron, and mint.", lunch, "16.50", false, true),
                food("Sambar Rice", "Comforting slow-simmered lentil and vegetable sambar folded with tempered rice.", lunch, "9.00", true, false),
                food("Paneer Butter Masala", "Soft cottage cheese cubes simmered in a rich tomato-cashew butter gravy.", dinner, "14.00", true, true),
                food("Mutton Biryani", "Succulent slow-braised goat meat and aged basmati rice sealed in dum.", dinner, "19.50", false, true),
                food("Mutton Curry", "Slow-simmered bone-in mutton in a deeply spiced homestyle onion-tomato gravy.", dinner, "18.50", false, false),
                food("Chapati", "Soft, hand-rolled whole wheat flatbreads cooked on a hot griddle.", dinner, "4.50", true, false),
                food("Paneer Tikka", "Char-grilled cottage cheese skewers marinated in spiced yogurt and bell peppers.", snacks, "12.50", true, true),
                food("Gobi Manchurian", "Crispy golden cauliflower florets tossed in a tangy garlic-soy glaze.", snacks, "10.50", true, true),
                food("Chicken 65", "Crispy South Indian spiced chicken tempered with curry leaves and green chilies.", snacks, "13.00", false, true),
                food("Chicken Tikka", "Boneless chicken morsels roasted over charcoal embers.", snacks, "14.00", false, true),
                food("Gulab Jamun", "Warm milk-solid dumplings steeped in rose-cardamom sugar syrup.", desserts, "6.00", true, true),
                food("Ice Cream", "Creamy artisanal scoops in vanilla, chocolate, and Alphonso mango.", desserts, "5.50", true, false),
                food("Mango Lassi", "Chilled yogurt smoothie blended with sweet Alphonso mango pulp.", beverages, "5.00", true, true),
                food("Masala Chai", "Freshly brewed Assam black tea simmered with ginger, cardamom, and milk.", beverages, "3.50", true, false),
                food("Fresh Lime Soda", "Sparkling chilled citrus refresher with lime juice and mint leaves.", beverages, "3.50", true, false)
        );
        foodItemRepository.saveAll(items);
        log.info("Seeded {} categories and {} food items.", categoryRepository.count(), items.size());
    }

    private FoodItem food(String name, String description, FoodCategory category,
                          String price, boolean isVeg, boolean popular) {
        return FoodItem.builder()
                .foodName(name)
                .description(description)
                .category(category)
                .pricePerPerson(new BigDecimal(price))
                .available(true)
                .isVeg(isVeg)
                .popular(popular)
                .build();
    }
}
