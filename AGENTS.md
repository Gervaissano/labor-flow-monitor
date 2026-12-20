# Architecture rules
- Keep role-policy helpers in the non-public `private` schema, with schema usage and function execution granted to authenticated callers but not anonymous callers; RLS evaluates them as the caller, so revoking signed-in execution breaks all role-based access.
