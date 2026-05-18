-- Query: Fill Rate by SKU Category
-- Purpose: Compute what fraction of ordered units were actually shipped,
--          grouped by product category. Highlights the Electronics gap.
-- Output columns: sku_category, units_ordered, units_shipped, fill_rate_pct

SELECT
    sku_category,
    SUM(units_ordered)                                              AS units_ordered,
    SUM(units_shipped)                                             AS units_shipped,
    ROUND(100.0 * SUM(units_shipped) / SUM(units_ordered), 2)     AS fill_rate_pct
FROM orders
GROUP BY sku_category
ORDER BY fill_rate_pct DESC;
