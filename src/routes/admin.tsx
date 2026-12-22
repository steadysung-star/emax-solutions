import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { RedirectToSignIn, SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";
import { adminList, attachFile, claimAdmin, cmsStatus, removePost, savePost } from "@/cms/api";

export const Route = createFileRoute("/admin")({
  component: Page,
  head: () => ({
    meta: [
      { title: "관리 | 이맥솔루션" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

type Board = "gonggo" | "news";

function Page() {
  return (
    <main className="cms-desk">
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <Desk />
      </SignedIn>
    </main>
  );
}

function Desk() {
  const [board, setBoard] = useState<Board>("gonggo");
  const [status, setStatus] = useState<{ isAdmin: boolean; adminCount: number } | null>(null);
  const [rows, setRows] = useState<{ id: string; title: string; date: string; notice?: boolean; body: string; author: string }[]>([]);
  const [error, setError] = useState("");
  const [cmsId, setCmsId] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("관리자");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [notice, setNotice] = useState(false);
  const [body, setBody] = useState("");
  const [isNew, setIsNew] = useState(true);

  async function refresh(next = board) {
    const s = await cmsStatus();
    setStatus(s);
    if (!s.isAdmin) return;
    const list = await adminList({ data: { board: next } });
    setRows(list);
  }

  useEffect(() => {
    refresh().catch((e) => setError(e instanceof Error ? e.message : "불러오지 못했습니다."));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board]);

  function reset() {
    setIsNew(true);
    setCmsId(String(Date.now()).slice(-4));
    setTitle("");
    setAuthor("관리자");
    setDate(new Date().toISOString().slice(0, 10));
    setNotice(false);
    setBody("");
  }

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await savePost({ data: { board, cmsId, title, author, date, notice, body, isNew } });
      setIsNew(false);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "저장 실패");
    }
  }

  function wrap(tag: string) {
    const el = document.getElementById("cms-body") as HTMLTextAreaElement | null;
    if (!el) return;
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const sel = body.slice(a, b) || "내용";
    const next = body.slice(0, a) + `<${tag}>${sel}</${tag}>` + body.slice(b);
    setBody(next);
  }

  return (
    <div className="cms-inner">
      <header>
        <div>
          <p>EMAX SOLUTIONS</p>
          <h1>공고 · 공지</h1>
        </div>
        <div className="cms-head-actions">
          <Link to="/ssot">마스터</Link>
          <UserButton />
        </div>
      </header>

      {status && !status.isAdmin ? (
        <section className="cms-card">
          <p>
            {status.adminCount === 0
              ? "아직 관리자가 없습니다. 이 계정을 첫 관리자로 등록합니다."
              : "이 계정은 관리자가 아닙니다."}
          </p>
          {status.adminCount === 0 ? (
            <button
              type="button"
              onClick={() =>
                claimAdmin()
                  .then(() => refresh())
                  .catch((e) => setError(e instanceof Error ? e.message : "등록 실패"))
              }
            >
              관리자로 등록
            </button>
          ) : null}
        </section>
      ) : null}

      {status?.isAdmin ? (
        <div className="cms-grid">
          <section>
            <div className="cms-tabs">
              <button type="button" className={board === "gonggo" ? "on" : ""} onClick={() => setBoard("gonggo")}>
                공고
              </button>
              <button type="button" className={board === "news" ? "on" : ""} onClick={() => setBoard("news")}>
                공지
              </button>
              <button type="button" onClick={reset}>
                새 글
              </button>
            </div>
            <ul className="cms-list">
              {rows.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsNew(false);
                      setCmsId(r.id);
                      setTitle(r.title);
                      setAuthor(r.author);
                      setDate(r.date);
                      setNotice(Boolean(r.notice));
                      setBody(r.body);
                    }}
                  >
                    {r.notice ? "[공지] " : ""}
                    {r.title}
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <form onSubmit={onSave}>
            <label>
              번호
              <input value={cmsId} onChange={(e) => setCmsId(e.target.value)} required disabled={!isNew} />
            </label>
            <label>
              제목
              <input value={title} onChange={(e) => setTitle(e.target.value)} required />
            </label>
            <label>
              작성자
              <input value={author} onChange={(e) => setAuthor(e.target.value)} />
            </label>
            <label>
              날짜
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
            </label>
            <label className="cms-check">
              <input type="checkbox" checked={notice} onChange={(e) => setNotice(e.target.checked)} /> 상단 고정
            </label>
            <div className="cms-tools">
              <button type="button" onClick={() => wrap("strong")}>
                굵게
              </button>
              <button type="button" onClick={() => wrap("h3")}>
                제목
              </button>
              <button type="button" onClick={() => setBody((b) => b + '<p style="text-align:center"></p>')}>
                가운데
              </button>
            </div>
            <textarea id="cms-body" value={body} onChange={(e) => setBody(e.target.value)} rows={14} placeholder="본문 HTML" />
            {error ? <p className="cms-error">{error}</p> : null}
            <div className="cms-actions">
              <button type="submit">{isNew ? "등록" : "수정"}</button>
              {!isNew ? (
                <button
                  type="button"
                  className="cms-ghost"
                  onClick={() =>
                    removePost({ data: { board, cmsId } })
                      .then(() => {
                        reset();
                        return refresh();
                      })
                      .catch((e) => setError(e instanceof Error ? e.message : "삭제 실패"))
                  }
                >
                  삭제
                </button>
              ) : null}
            </div>
            {!isNew ? (
              <label>
                첨부
                <input
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      const dataB64 = String(reader.result).split(",")[1] ?? "";
                      attachFile({ data: { board, cmsId, filename: file.name, mime: file.type, dataB64 } })
                        .then(() => setError(""))
                        .catch((err) => setError(err instanceof Error ? err.message : "첨부 실패"));
                    };
                    reader.readAsDataURL(file);
                  }}
                />
              </label>
            ) : null}
            <p className="cms-muted">저장 후 공고·공지 페이지에 바로 반영됩니다. 주소·실적·계약은 여기가 아니라 마스터입니다.</p>
          </form>
        </div>
      ) : null}
    </div>
  );
}
