-- Query: Dock Scheduling Analysis (Dwell Time Heatmap Data)
-- Purpose: Produce data for a bay × day-of-week heatmap to identify
--          peak dwell periods (e.g., Bay 7 peaks Tue–Wed mornings).
-- Day of week: 0=Sunday, 1=Monday, ..., 6=Saturday
-- Output columns: dock_bay, day_of_week, day_name, avg_dwell_hrs, order_count

SELECT
    dock_bay,
    CAST(strftime('%w', order_date) AS INTEGER)   AS day_of_week,
    CASE strftime('%w', order_date)
        WHEN '0' THEN 'Sun'
        WHEN '1' THEN 'Mon'
        WHEN '2' THEN 'Tue'
        WHEN '3' THEN 'Wed'
        WHEN '4' THEN 'Thu'
        WHEN '5' THEN 'Fri'
        WHEN '6' THEN 'Sat'
    END                                           AS day_name,
    ROUND(AVG(dwell_time_hrs), 2)                 AS avg_dwell_hrs,
    COUNT(*)                                      AS order_count
FROM orders
GROUP BY dock_bay, day_of_week
ORDER BY dock_bay, day_of_week;
