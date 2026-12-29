package com.cateringplanner.util;

import java.security.SecureRandom;
import java.time.Year;

public final class OrderNumberGenerator {

    private static final SecureRandom RANDOM = new SecureRandom();

    private OrderNumberGenerator() {
    }

    public static String generate() {
        int year = Year.now().getValue();
        int num = 1000 + RANDOM.nextInt(9000);
        return String.format("COP-%d-%d", year, num);
    }
}
