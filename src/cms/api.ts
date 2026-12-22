import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import { POST_RECORDS } from "@/ssot/content";
import type { Post } from "@/data/posts";

type Board = "gonggo" | "news";

type PostRow = {
  id: string;
  board: Board;
  cms_id: string;
  title: string;
  author: string;
  published_on: string;
  views: number;
  notice: boolean;
  body_html: string;
};

function boardOf(value: string): Board {
  if (value !== "gonggo" && value !== "news") throw new Error("게시판이 아닙니다.");
  return value;
}

function cleanHtml(html: string) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

function toPost(row: PostRow): Post {
  const date = String(row.published_on).slice(0, 10);
  return {
    id: row.cms_id,
    title: row.title,
    author: row.author,
    date,
    views: Number(row.views) || 0,
    notice: Boolean(row.notice),
    body: row.body_html,
  };
}

async function ensureSeed() {
  const sql = await getSql();
  const n = await sql<{ c: number }>`select count(*)::int as c from cms_posts`;
  if (Number(n[0]?.c) > 0) return;
  for (const p of POST_RECORDS) {
    await sql`
      insert into cms_posts (id, board, cms_id, title, author, published_on, views, notice, body_html, publication)
      values (
        ${p.id}, ${p.board}, ${p.cmsId}, ${p.title}, ${p.author}, ${p.date},
        ${p.views}, ${Boolean(p.notice)}, ${p.body}, ${p.publication}
      )
      on conflict (id) do nothing
    `;
  }
}

async function assertAdmin(userId: string) {
  const sql = await getSql();
  const rows = await sql<{ user_id: string }>`select user_id from cms_admins where user_id = ${userId}`;
  if (!rows[0]) throw new Error("관리자만 글을 고칠 수 있습니다.");
}

export const listBoard = createServerFn({ method: "GET" })
  .validator((input: { board: string }) => ({ board: boardOf(input.board) }))
  .handler(async ({ data }) => {
    await ensureSeed();
    const sql = await getSql();
    const rows = await sql<PostRow>`
      select id, board, cms_id, title, author, published_on, views, notice, body_html
      from cms_posts
      where board = ${data.board} and publication = 'public'
      order by notice desc, published_on desc, cms_id desc
    `;
    return rows.map(toPost);
  });

export const readPost = createServerFn({ method: "GET" })
  .validator((input: { board: string; id: string }) => ({ board: boardOf(input.board), id: input.id }))
  .handler(async ({ data }) => {
    await ensureSeed();
    const sql = await getSql();
    const rows = await sql<PostRow>`
      select id, board, cms_id, title, author, published_on, views, notice, body_html
      from cms_posts where board = ${data.board} and cms_id = ${data.id}
    `;
    const row = rows[0];
    if (!row) return { post: null as Post | null, files: [] as { id: string; filename: string }[], internalId: "" };
    await sql`update cms_posts set views = views + 1 where id = ${row.id}`;
    const files = await sql<{ id: string; filename: string }>`
      select id, filename from cms_files where post_id = ${row.id} order by created_at
    `;
    return { post: { ...toPost(row), views: toPost(row).views + 1 }, files, internalId: row.id };
  });

export const cmsStatus = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await ensureSeed();
    const sql = await getSql();
    const admins = await sql<{ user_id: string; email: string }>`select user_id, email from cms_admins`;
    const counts = await sql<{ board: string; c: number }>`select board, count(*)::int as c from cms_posts group by board`;
    return {
      isAdmin: admins.some((a) => a.user_id === context.userId),
      adminCount: admins.length,
      notices: Number(counts.find((c) => c.board === "gonggo")?.c ?? 0),
      news: Number(counts.find((c) => c.board === "news")?.c ?? 0),
    };
  });

export const claimAdmin = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const admins = await sql<{ c: number }>`select count(*)::int as c from cms_admins`;
    if (Number(admins[0]?.c) > 0) {
      const mine = await sql`select user_id from cms_admins where user_id = ${context.userId}`;
      if (!mine[0]) throw new Error("이미 관리자가 있습니다. 기존 관리자에게 권한을 요청하세요.");
      return { ok: true };
    }
    const found = await sql<{ email: string }>`select email from "user" where id = ${context.userId}`;
    const email = found[0]?.email ?? context.userId;
    await sql`insert into cms_admins (user_id, email) values (${context.userId}, ${email}) on conflict (user_id) do nothing`;
    return { ok: true };
  });

export const adminList = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { board: string }) => ({ board: boardOf(input.board) }))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);
    await ensureSeed();
    const sql = await getSql();
    const rows = await sql<PostRow>`
      select id, board, cms_id, title, author, published_on, views, notice, body_html
      from cms_posts where board = ${data.board}
      order by published_on desc, cms_id desc
    `;
    return rows.map((r) => ({ ...toPost(r), internalId: r.id }));
  });

export const savePost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: {
    board: string;
    cmsId: string;
    title: string;
    author: string;
    date: string;
    notice: boolean;
    body: string;
    isNew: boolean;
  }) => ({
    board: boardOf(input.board),
    cmsId: input.cmsId.trim(),
    title: input.title.trim(),
    author: (input.author || "관리자").trim(),
    date: input.date,
    notice: Boolean(input.notice),
    body: cleanHtml(input.body || ""),
    isNew: Boolean(input.isNew),
  }))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);
    if (!data.title) throw new Error("제목을 입력하세요.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error("날짜는 YYYY-MM-DD 입니다.");
    const sql = await getSql();
    const id = `${data.board}-${data.cmsId}`;
    if (data.isNew) {
      const hit = await sql`select id from cms_posts where id = ${id}`;
      if (hit[0]) throw new Error("같은 번호의 글이 있습니다.");
      await sql`
        insert into cms_posts (id, board, cms_id, title, author, published_on, views, notice, body_html)
        values (${id}, ${data.board}, ${data.cmsId}, ${data.title}, ${data.author}, ${data.date}, 0, ${data.notice}, ${data.body})
      `;
    } else {
      await sql`
        update cms_posts
        set title = ${data.title}, author = ${data.author}, published_on = ${data.date},
            notice = ${data.notice}, body_html = ${data.body}, updated_at = now()
        where id = ${id}
      `;
    }
    return { id: data.cmsId };
  });

export const removePost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { board: string; cmsId: string }) => ({ board: boardOf(input.board), cmsId: input.cmsId }))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);
    const sql = await getSql();
    await sql`delete from cms_posts where board = ${data.board} and cms_id = ${data.cmsId}`;
    return { ok: true };
  });

export const attachFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { board: string; cmsId: string; filename: string; mime: string; dataB64: string }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context.userId);
    if (data.dataB64.length > 8_000_000) throw new Error("파일은 6MB 이하로 올려 주세요.");
    const sql = await getSql();
    const rows = await sql<{ id: string }>`select id from cms_posts where board = ${boardOf(data.board)} and cms_id = ${data.cmsId}`;
    const post = rows[0];
    if (!post) throw new Error("글을 먼저 저장하세요.");
    const id = `file-${Date.now().toString(36)}`;
    await sql`
      insert into cms_files (id, post_id, filename, mime, data_b64)
      values (${id}, ${post.id}, ${data.filename}, ${data.mime || "application/octet-stream"}, ${data.dataB64})
    `;
    return { id, filename: data.filename };
  });

export const listFiles = createServerFn({ method: "GET" })
  .validator((input: { board: string; cmsId: string }) => input)
  .handler(async ({ data }) => {
    const sql = await getSql();
    const rows = await sql<{ id: string }>`select id from cms_posts where board = ${boardOf(data.board)} and cms_id = ${data.cmsId}`;
    if (!rows[0]) return [] as { id: string; filename: string }[];
    return sql<{ id: string; filename: string }>`select id, filename from cms_files where post_id = ${rows[0].id} order by created_at`;
  });

export async function readFile(id: string) {
  const sql = await getSql();
  const rows = await sql<{ filename: string; mime: string; data_b64: string }>`
    select filename, mime, data_b64 from cms_files where id = ${id}
  `;
  return rows[0] ?? null;
}
