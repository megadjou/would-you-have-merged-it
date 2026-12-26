-- Supabase adds this function itself. Nobody needs to call it from outside.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
