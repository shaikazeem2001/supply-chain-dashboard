-- Query: Carrier C Express Q3 Anomaly Investigation
-- Purpose: Deep-dive into Carrier C Express performance by quarter to
--          quantify the Q3 OTIF collapse (81% → 58%) mentioned in the memo.
-- Output columns: quarter, carrier, total_orders, otif_pct, avg_dwell_hrs

WITH quarters AS (
    SELECT
        *,
        CASE
            WHEN strftime('%m', order_date) IN ('01','02','03') THEN 'Q1'
            WHEN strftime('%m', order_date) IN ('04','05','06') THEN 'Q2'
            WHEN strftime('%m', order_date) IN ('07','08','09') THEN 'Q3'
            ELSE 'Q4'
        END AS quarter
    FROM orders
    WHERE carrier = 'Carrier C Express'
)
SELECT
    quarter,
    carrier,
    COUNT(*)                                                              AS total_orders,
    ROUND(
        100.0 * SUM(
            CASE WHEN ship_date <= due_date
                  AND units_shipped >= units_ordered THEN 1 ELSE 0 END
        ) / COUNT(*), 2
    )                                                                     AS otif_pct,
    ROUND(AVG(dwell_time_hrs), 2)                                        AS avg_dwell_hrs
FROM quarters
GROUP BY quarter
ORDER BY quarter;
