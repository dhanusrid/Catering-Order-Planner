package com.cateringplanner.util;

/**
 * Shared validation constraints and error message constants.
 */
public final class ValidationConstants {

    private ValidationConstants() {
    }

    public static final int MIN_PASSWORD_LENGTH = 6;
    public static final int MAX_NAME_LENGTH = 120;
    public static final int MAX_EMAIL_LENGTH = 150;
    public static final int MAX_PHONE_LENGTH = 30;
    public static final int MAX_ADDRESS_LENGTH = 300;
    public static final int MIN_GUEST_COUNT = 1;
    public static final int MIN_ITEM_QUANTITY = 1;

    public static final String EMAIL_REGEX = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$";
}
