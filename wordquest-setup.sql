-- Run once in Supabase SQL Editor.
insert into public.apps (app_key, app_name, subject, active)
values ('wordquest', 'Word Quest', 'English', true)
on conflict (app_key)
do update set app_name=excluded.app_name, subject=excluded.subject, active=excluded.active;
