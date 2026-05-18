-- Query: Dwell Time by Dock Bay
-- Purpose: Identify which dock bays have the highest truck wait times.
--          Bay 7 is the known outlier at ~6.4 hrs vs fleet avg ~3.2 hrs.
-- Output columns: dock_bay, avg_dwell_hrs, max_dwell_hrs, order_count, pct_above_5hrs

SELECT
    dock_bay,
    ROUND(AVG(dwell_time_hrs), 2)                                  AS avg_dwell_hrs,
    ROUND(MAX(dwell_time_hrs), 2)                                  AS max_dwell_hrs,
    COUNT(*)                                                       AS order_count,
    ROUND(
        100.0 * SUM(CASE WHEN dwell_time_hrs > 5 THEN 1 ELSE 0 END)
        / COUNT(*), 2
    )                                                              AS pct_above_5hrs
FROM orders
GROUP BY dock_bay
ORDER BY avg_dwell_hrs DESC;
