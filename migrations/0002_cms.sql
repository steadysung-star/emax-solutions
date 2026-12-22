-- Company desk. Posts are shared. cms_admins is the write allowlist.
create table if not exists cms_posts (
  id            text primary key,
  board         text not null check (board in ('gonggo', 'news')),
  cms_id        text not null,
  title         text not null,
  author        text not null default '관리자',
  published_on  date not null,
  views         integer not null default 0,
  notice        boolean not null default false,
  body_html     text not null default '',
  publication   text not null default 'public',
  updated_at    timestamptz not null default now(),
  unique (board, cms_id)
);

create index if not exists cms_posts_board_idx on cms_posts (board, published_on desc);

create table if not exists cms_files (
  id         text primary key,
  post_id    text not null references cms_posts (id) on delete cascade,
  filename   text not null,
  mime       text not null,
  data_b64   text not null,
  created_at timestamptz not null default now()
);

create table if not exists cms_admins (
  user_id    text primary key,
  email      text not null,
  created_at timestamptz not null default now()
);
