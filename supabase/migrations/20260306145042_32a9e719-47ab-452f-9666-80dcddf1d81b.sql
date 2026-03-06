
UPDATE public.user_roles SET role = 'admin' WHERE user_id = 'befefce9-675c-40e8-9a5a-3d70bb4dc8fd';

UPDATE auth.users 
SET email_confirmed_at = now(),
    updated_at = now()
WHERE id = 'befefce9-675c-40e8-9a5a-3d70bb4dc8fd';
