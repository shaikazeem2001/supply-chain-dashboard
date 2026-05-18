-- Query: Carrier Performance Scorecard
-- Purpose: Rank all carriers by OTIF, dwell time, and order accuracy.
--          Carrier C Express should rank last due to Q3 underperformance.
-- Output columns: carrier, total_orders, otif_pct, avg_dwell_hrs, accuracy_pct, rank

SELECT
    carrier,
    COUNT(*)                                                                AS total_orders,
    ROUND(
        100.0 * SUM(
            CASE WHEN ship_date <= due_date
                  AND units_shipped >= units_ordered THEN 1 ELSE 0 END
        ) / COUNT(*), 2
    )                                                                       AS otif_pct,
    ROUND(AVG(dwell_time_hrs), 2)                                          AS avg_dwell_hrs,
    ROUND(100.0 * SUM(order_accuracy) / COUNT(*), 2)                       AS accuracy_pct,
    RANK() OVER (
        ORDER BY
            SUM(CASE WHEN ship_date <= due_date
                      AND units_shipped >= units_ordered THEN 1 ELSE 0 END)
            * 1.0 / COUNT(*) DESC
    )                                                                       AS rank
FROM orders
GROUP BY carrier
ORDER BY rank;
