-- صِلة v5 — شغّل الملف ده كله مرة واحدة في Supabase > SQL Editor > Run
-- آمن لو شغلته أكتر من مرة (كل أمر مكتوب بشكل يتحمل التكرار)

-- 0) دالة العضوية (موجودة من قبل، بنتأكد بس)
create or replace function public.is_member(cid uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from public.members where conversation_id = cid and user_id = auth.uid()) $$;
revoke execute on function public.is_member(uuid) from public, anon;
grant execute on function public.is_member(uuid) to authenticated;

-- 1) الرسائل: ملفات + صور + فيديو + صوت + ملصقات + سجل مكالمات + رد
alter table public.messages add column if not exists kind text not null default 'text';
alter table public.messages add column if not exists file_path text;
alter table public.messages add column if not exists file_name text;
alter table public.messages add column if not exists file_size bigint;
alter table public.messages add column if not exists mime text;
alter table public.messages add column if not exists reply_to bigint references public.messages(id) on delete set null;
alter table public.messages drop constraint if exists messages_kind_check;
alter table public.messages add constraint messages_kind_check
  check (kind in ('text', 'image', 'video', 'file', 'audio', 'sticker', 'call'));

-- 2) الأعضاء: كتم بمدة + آخر قراءة (علامة ✓✓)
alter table public.members add column if not exists muted_until timestamptz;
alter table public.members add column if not exists last_read_at timestamptz;
grant update (muted, muted_until, last_read_at) on public.members to authenticated;

-- 3) الحظر (blocking)
create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  constraint blocks_not_self check (blocker_id <> blocked_id)
);
create index if not exists blocks_blocked_idx on public.blocks (blocked_id);
alter table public.blocks enable row level security;
revoke all on public.blocks from anon, authenticated;
grant select on public.blocks to authenticated;
grant insert (blocker_id, blocked_id) on public.blocks to authenticated;
grant delete on public.blocks to authenticated;

drop policy if exists "blocks read" on public.blocks;
drop policy if exists "blocks insert" on public.blocks;
drop policy if exists "blocks delete" on public.blocks;
-- اللي عمل الحظر واللي اتحظر عليه: الاتنين يشوفوا الصف (عشان اللي اتحظر يعرف)
create policy "blocks read" on public.blocks for select to authenticated
  using (blocker_id = auth.uid() or blocked_id = auth.uid());
create policy "blocks insert" on public.blocks for insert to authenticated
  with check (blocker_id = auth.uid());
-- إلغاء الحظر في أي وقت، من غير أي انتظار
create policy "blocks delete" on public.blocks for delete to authenticated
  using (blocker_id = auth.uid());

create or replace function public.blocked_between(a uuid, b uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists (
     select 1 from public.blocks
     where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)
   ) $$;
revoke execute on function public.blocked_between(uuid, uuid) from public, anon;
grant execute on function public.blocked_between(uuid, uuid) to authenticated;

create or replace function public.dm_blocked(cid uuid) returns boolean
language sql security definer stable set search_path = public as
$$ select exists (
     select 1 from public.conversations c
     join public.members m on m.conversation_id = c.id
     where c.id = cid and not c.is_group and m.user_id <> auth.uid()
       and public.blocked_between(auth.uid(), m.user_id)
   ) $$;
revoke execute on function public.dm_blocked(uuid) from public, anon;
grant execute on function public.dm_blocked(uuid) to authenticated;

-- 4) الرسائل: إرسال + مسح + منع الإرسال في الشات الفردي لو فيه حظر (من السيرفر مش من الواجهة بس)
drop policy if exists "msg insert" on public.messages;
create policy "msg insert" on public.messages for insert to authenticated
  with check (
    sender_id = auth.uid()
    and public.is_member(conversation_id)
    and (file_path is null or file_path like conversation_id::text || '/%')
    and not public.dm_blocked(conversation_id)
  );
grant insert (conversation_id, body, kind, file_path, file_name, file_size, mime, reply_to) on public.messages to authenticated;

drop policy if exists "msg delete own" on public.messages;
create policy "msg delete own" on public.messages for delete to authenticated
  using (sender_id = auth.uid());
grant delete on public.messages to authenticated;

-- 5) التفاعلات (قلوب وإيموجي على الرسائل)
create table if not exists public.reactions (
  message_id bigint not null references public.messages(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  emoji text not null check (char_length(emoji) between 1 and 8),
  created_at timestamptz not null default now(),
  primary key (message_id, user_id)
);
create index if not exists reactions_message_idx on public.reactions (message_id);
alter table public.reactions enable row level security;
revoke all on public.reactions from anon, authenticated;
grant select, insert, update, delete on public.reactions to authenticated;

drop policy if exists "react read" on public.reactions;
drop policy if exists "react write" on public.reactions;
drop policy if exists "react update" on public.reactions;
drop policy if exists "react delete" on public.reactions;
create policy "react read" on public.reactions for select to authenticated
  using (exists (select 1 from public.messages m where m.id = message_id and public.is_member(m.conversation_id)));
create policy "react write" on public.reactions for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.messages m where m.id = message_id and public.is_member(m.conversation_id)));
create policy "react update" on public.reactions for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "react delete" on public.reactions for delete to authenticated
  using (user_id = auth.uid());

-- 6) الجروبات: صورة ووصف + ضيف أعضاء + غيّر الاسم
alter table public.conversations add column if not exists avatar text;
alter table public.conversations add column if not exists about text;
grant update (name, avatar, about) on public.conversations to authenticated;
drop policy if exists "conv update name" on public.conversations;
create policy "conv update name" on public.conversations for update to authenticated
  using (is_group and created_by = auth.uid())
  with check (is_group and created_by = auth.uid());

create or replace function public.add_members(cid uuid, ids uuid[]) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from public.members where conversation_id = cid and user_id = auth.uid()) then
    raise exception 'not a member';
  end if;
  if not exists (select 1 from public.conversations where id = cid and is_group) then
    raise exception 'not a group';
  end if;
  if array_length(ids, 1) is null or array_length(ids, 1) > 100 then raise exception 'bad list'; end if;
  insert into public.members (conversation_id, user_id)
    select cid, p.id from public.profiles p where p.id = any(ids)
    on conflict do nothing;
  get diagnostics n = row_count;
  return n;
end $$;
revoke execute on function public.add_members(uuid, uuid[]) from public, anon;
grant execute on function public.add_members(uuid, uuid[]) to authenticated;

-- 7) التخزين: باكت المرفقات (خاص) — 50 ميجا للملف = أقصى حجم مسموح في الخطة المجانية
insert into storage.buckets (id, name, public, file_size_limit)
values ('attachments', 'attachments', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

drop policy if exists "att read" on storage.objects;
drop policy if exists "att insert" on storage.objects;
create policy "att read" on storage.objects for select to authenticated
  using (bucket_id = 'attachments' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy "att insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'attachments' and public.is_member(((storage.foldername(name))[1])::uuid));

-- 8) ريل تايم: الرسائل والأعضاء والحظر والتفاعلات
alter table public.messages replica identity full;
alter table public.blocks replica identity full;
alter table public.reactions replica identity full;
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages') then
    alter publication supabase_realtime add table public.messages;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'members') then
    alter publication supabase_realtime add table public.members;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'blocks') then
    alter publication supabase_realtime add table public.blocks;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'reactions') then
    alter publication supabase_realtime add table public.reactions;
  end if;
end $$;

-- 9) تأكيد الصلاحيات الأساسية (لو الجداول اتعملت من ملف أقدم)
grant select on public.profiles, public.conversations, public.members, public.messages to authenticated;
grant update (display_name, color, avatar) on public.profiles to authenticated;
grant delete on public.conversations, public.members to authenticated;

-- تم
