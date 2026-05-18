-- Query: Late Delivery Root Cause Analysis
-- Purpose: Identify which carriers, regions, and dock bays are responsible
--          for the most late/failed deliveries — the starting point for
--          the process improvement memo.
-- Output columns: carrier, region, dock_bay, late_count, pct_of_total_late

WITH total_late AS (
    SELECT COUNT(*) AS cnt
    FROM orders
    WHERE delivery_status IN ('Late', 'Failed')
)
SELECT
    o.carrier,
    o.region,
    o.dock_bay,
    COUNT(*)                                                       AS late_count,
    ROUND(100.0 * COUNT(*) / t.cnt, 2)                            AS pct_of_total_late
FROM orders o
CROSS JOIN total_late t
WHERE o.delivery_status IN ('Late', 'Failed')
GROUP BY o.carrier, o.region, o.dock_bay
ORDER BY late_count DESC
LIMIT 30;
