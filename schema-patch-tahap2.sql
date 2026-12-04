-- Jalankan sekali di Supabase SQL Editor (setelah schema.sql).
-- Menutup celah: fungsi helper tidak boleh dipanggil langsung oleh pengguna biasa.
revoke execute on function notify(uuid,text,text,text,text) from public, anon, authenticated;
revoke execute on function log_act(text,text,text,jsonb) from public, anon, authenticated;
-- Pencatatan aktivitas dari frontend, hanya berlaku untuk admin.
create function rpc_log(act text, ent text, eid text) returns void language plpgsql security definer set search_path=public as $$
begin if is_admin() then insert into activity_logs(actor_id,action,entity,entity_id) values(auth.uid(),act,ent,eid); end if; end $$;
