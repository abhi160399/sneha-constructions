-- Client update, 2026-12-25: construction packages now start from ₹1,900/sq ft
-- (was ₹1,875). Keeps the database in step with src/content/site.ts.

update site_settings
set value      = '1900'::jsonb,
    updated_at = now()
where key = 'base_rate_sqft';

update estimator_rates
set base_rate_sqft = 1900
where package = 'essential'
  and base_rate_sqft = 1875;
