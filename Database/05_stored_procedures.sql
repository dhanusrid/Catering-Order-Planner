-- ============================================================================
-- Catering Order Planner
-- Script 05: Stored Procedures
-- Database : catering_order_planner
--
-- Execution Order: 5 of 8
-- Contains only genuinely useful operational procedures aligned with the
-- Spring Boot backend's order cost and pending payment calculations.
-- ============================================================================

USE catering_order_planner;

DELIMITER $$

-- ----------------------------------------------------------------------------
-- Procedure: sp_get_order_payment_summary
-- Returns total amount, paid amount, pending balance, and payment status
-- for a given catering order ID (mirrors PaymentServiceImpl logic).
-- ----------------------------------------------------------------------------
DROP PROCEDURE IF EXISTS sp_get_order_payment_summary $$
CREATE PROCEDURE sp_get_order_payment_summary (
    IN p_order_id BIGINT
)
BEGIN
    SELECT
        o.id                                                       AS order_id,
        o.order_number                                             AS order_number,
        o.total_amount                                             AS total_amount,
        COALESCE(SUM(CASE
            WHEN p.payment_status IN ('PAID', 'PARTIALLY_PAID')
            THEN p.amount
            ELSE 0.00
        END), 0.00)                                                AS paid_amount,
        GREATEST(
            o.total_amount - COALESCE(SUM(CASE
                WHEN p.payment_status IN ('PAID', 'PARTIALLY_PAID')
                THEN p.amount
                ELSE 0.00
            END), 0.00),
            0.00
        )                                                          AS pending_amount,
        o.payment_status                                           AS payment_status
    FROM catering_orders o
    LEFT JOIN payments p ON p.order_id = o.id
    WHERE o.id = p_order_id
    GROUP BY o.id, o.order_number, o.total_amount, o.payment_status;
END $$

-- ----------------------------------------------------------------------------
-- Procedure: sp_get_revenue_report
-- Returns daily or monthly revenue summary for non-cancelled orders within
-- an optional date range (mirrors ReportServiceImpl.getRevenueReport).
-- ----------------------------------------------------------------------------
DROP PROCEDURE IF EXISTS sp_get_revenue_report $$
CREATE PROCEDURE sp_get_revenue_report (
    IN p_start_date DATE,
    IN p_end_date   DATE,
    IN p_group_type VARCHAR(10)
)
BEGIN
    IF UPPER(COALESCE(p_group_type, 'MONTHLY')) = 'DAILY' THEN
        SELECT
            DATE_FORMAT(o.event_date, '%Y-%m-%d') AS period,
            COUNT(*)                              AS order_count,
            COALESCE(SUM(o.total_amount), 0.00)   AS total_revenue
        FROM catering_orders o
        WHERE o.order_status <> 'CANCELLED'
          AND (p_start_date IS NULL OR o.event_date >= p_start_date)
          AND (p_end_date   IS NULL OR o.event_date <= p_end_date)
        GROUP BY DATE_FORMAT(o.event_date, '%Y-%m-%d')
        ORDER BY period ASC;
    ELSE
        SELECT
            DATE_FORMAT(o.event_date, '%Y-%m')    AS period,
            COUNT(*)                              AS order_count,
            COALESCE(SUM(o.total_amount), 0.00)   AS total_revenue
        FROM catering_orders o
        WHERE o.order_status <> 'CANCELLED'
          AND (p_start_date IS NULL OR o.event_date >= p_start_date)
          AND (p_end_date   IS NULL OR o.event_date <= p_end_date)
        GROUP BY DATE_FORMAT(o.event_date, '%Y-%m')
        ORDER BY period ASC;
    END IF;
END $$

DELIMITER ;
