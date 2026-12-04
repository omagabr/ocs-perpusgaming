-- Jalankan sekali di Supabase SQL Editor.
-- Pembaca memperbarui profilnya sendiri lewat fungsi ini (tanpa membuka hak tulis tabel).
create function rpc_update_profile(p_name text, p_phone text, p_address text) returns void language plpgsql security definer set search_path=public as $$
begin
 if length(trim(coalesce(p_name,'')))=0 then raise exception 'Nama wajib diisi'; end if;
 update users set full_name=trim(p_name) where id=auth.uid() and role='reader';
 update readers set phone=nullif(trim(coalesce(p_phone,'')),''), address=nullif(trim(coalesce(p_address,'')),'') where user_id=auth.uid();
end $$;
