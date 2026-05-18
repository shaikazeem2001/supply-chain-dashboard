-- Query: Executive Summary View
-- Purpose: Single-row summary of all top-level KPIs for the dashboard
--          overview card and for quick executive reporting.
-- Output columns: overall_otif_pct, overall_fill_rate_pct, overall_accuracy_pct,
--                 avg_dwell_hrs, total_orders, late_orders, worst_carrier, worst_bay

WITH kpis AS (
    SELECT
        ROUND(100.0 * SUM(
            CASE WHEN ship_date <= due_date
                  AND units_shipped >= units_ordered THEN 1 ELSE 0 END
        ) / COUNT(*), 2)                                          AS overall_otif_pct,

        ROUND(100.0 * SUM(units_shipped) / SUM(units_ordered), 2) AS overall_fill_rate_pct,

        ROUND(100.0 * SUM(order_accuracy) / COUNT(*), 2)          AS overall_accuracy_pct,

        ROUND(AVG(dwell_time_hrs), 2)                              AS avg_dwell_hrs,

        COUNT(*)                                                   AS total_orders,

        SUM(CASE WHEN delivery_status IN ('Late','Failed') THEN 1 ELSE 0 END)
                                                                   AS late_orders
    FROM orders
),
worst_carrier AS (
    SELECT carrier
    FROM orders
    GROUP BY carrier
    ORDER BY SUM(
        CASE WHEN ship_date <= due_date
              AND units_shipped >= units_ordered THEN 1 ELSE 0 END
    ) * 1.0 / COUNT(*) ASC
    LIMIT 1
),
worst_bay AS (
    SELECT dock_bay
    FROM orders
    GROUP BY dock_bay
    ORDER BY AVG(dwell_time_hrs) DESC
    LIMIT 1
)
SELECT
    k.overall_otif_pct,
    k.overall_fill_rate_pct,
    k.overall_accuracy_pct,
    k.avg_dwell_hrs,
    k.total_orders,
    k.late_orders,
    wc.carrier   AS worst_carrier,
    wb.dock_bay  AS worst_bay
FROM kpis k, worst_carrier wc, worst_bay wb;
