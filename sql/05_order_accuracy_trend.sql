-- Query: Order Accuracy Trend
-- Purpose: Track monthly order accuracy % with a rolling 3-month average
--          to smooth volatility and identify sustained improvement/decline.
-- Output columns: month, total_orders, accurate_orders, accuracy_pct, rolling_3mo_avg

WITH monthly AS (
    SELECT
        strftime('%Y-%m', order_date)                   AS month,
        COUNT(*)                                        AS total_orders,
        SUM(order_accuracy)                             AS accurate_orders,
        ROUND(100.0 * SUM(order_accuracy) / COUNT(*), 2) AS accuracy_pct
    FROM orders
    GROUP BY month
)
SELECT
    month,
    total_orders,
    accurate_orders,
    accuracy_pct,
    ROUND(
        AVG(accuracy_pct) OVER (
            ORDER BY month
            ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
        ), 2
    ) AS rolling_3mo_avg
FROM monthly
ORDER BY month;
