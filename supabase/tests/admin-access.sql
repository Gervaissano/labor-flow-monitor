-- Regression: policies must be able to check signed-in roles, never anonymous callers.
-- Each expression fails with division by zero when its access rule is broken.
SELECT
  1 / CASE WHEN has_schema_privilege('authenticated', 'private', 'USAGE') THEN 1 ELSE 0 END AS signed_in_schema_access,
  1 / CASE WHEN has_function_privilege('authenticated', 'private.has_role(uuid, public.app_role)', 'EXECUTE') THEN 1 ELSE 0 END AS signed_in_role_check,
  1 / CASE WHEN NOT has_function_privilege('anon', 'private.has_role(uuid, public.app_role)', 'EXECUTE') THEN 1 ELSE 0 END AS anonymous_role_check_blocked;
