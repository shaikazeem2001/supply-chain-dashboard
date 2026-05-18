-- Query: Regional Fill Rate
-- Purpose: Break down fill rate by region AND SKU category to identify
--          geographic supply gaps (useful for regional inventory recommendations).
-- Output columns: region, sku_category, fill_rate_pct, order_count

SELECT
    region,
    sku_category,
    ROUND(100.0 * SUM(units_shipped) / SUM(units_ordered), 2)     AS fill_rate_pct,
    COUNT(*)                                                       AS order_count
FROM orders
GROUP BY region, sku_category
ORDER BY region, fill_rate_pct ASC;
