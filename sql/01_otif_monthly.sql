-- Query: Monthly OTIF Rate
-- Purpose: Compute On-Time In-Full percentage per month.
--          OTIF = ship_date <= due_date AND units_shipped >= units_ordered
-- Output columns: month, total_orders, otif_count, otif_pct

SELECT
    strftime('%Y-%m', order_date)                                        AS month,
    COUNT(*)                                                             AS total_orders,
    SUM(
        CASE WHEN ship_date <= due_date
              AND units_shipped >= units_ordered THEN 1 ELSE 0 END
    )                                                                    AS otif_count,
    ROUND(
        100.0 * SUM(
            CASE WHEN ship_date <= due_date
                  AND units_shipped >= units_ordered THEN 1 ELSE 0 END
        ) / COUNT(*), 2
    )                                                                    AS otif_pct
FROM orders
GROUP BY month
ORDER BY month;
