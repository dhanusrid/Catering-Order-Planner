-- ============================================================================
-- Catering Order Planner
-- Script 01: Create Database
-- Database Name : catering_order_planner
-- Engine        : InnoDB (table-level)
-- Charset       : utf8mb4 / utf8mb4_unicode_ci
-- MySQL Version : 8.0+
--
-- Execution Order: 1 of 8
-- NOTE: Backend/src/main/resources/application.properties currently points to
--       "catering_planner_db". See Database/README.md for alignment details.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS catering_order_planner
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE catering_order_planner;
