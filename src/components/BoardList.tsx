import { useMemo, useState } from "react";
import { LocLink } from "@/components/LocLink";
import { useLocale } from "@/lib/i18n";
import type { Post } from "@/ssot";

type Base = "/ir/notices" | "/esg/news";

function PostLink({
  base,
  id,
  children,
  className,
}: {
  base: Base;
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <LocLink to={`${base}/${id}`} className={className}>
      {children}
    </LocLink>
  );
}

function ListLink({ base, children }: { base: Base; children: React.ReactNode }) {
  return <LocLink to={base}>{children}</LocLink>;
}

export function BoardList({ posts, base }: { posts: Post[]; base: Base }) {
  const locale = useLocale();
  const en = locale === "en";
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const k = q.trim();
    if (!k) return posts;
    return posts.filter((p) => p.title.includes(k));
  }, [posts, q]);

  return (
    <>
      <div className="board-search">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="total-page">
            {en ? "Total" : "전체"} : {filtered.length}
          </div>
          <div className="search">
            <input
              type="text"
              className="input"
              placeholder={en ? "Search" : "검색어"}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button type="submit" className="btn-pack medium dark">
              {en ? "Search" : "검색하기"}
            </button>
          </div>
        </form>
      </div>

      <div className="board-list">
        <table>
          <caption>{en ? "List" : "목록"}</caption>
          <colgroup>
            <col style={{ width: 85 }} />
            <col />
            <col style={{ width: 120 }} />
            <col style={{ width: 140 }} />
            <col style={{ width: 85 }} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">{en ? "No." : "번호"}</th>
              <th scope="col">{en ? "Title" : "제목"}</th>
              <th scope="col">{en ? "Author" : "작성자"}</th>
              <th scope="col">{en ? "Date" : "등록일"}</th>
              <th scope="col">{en ? "Views" : "조회"}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id}>
                <td>{p.notice ? <span className="label">{en ? "Notice" : "공지"}</span> : filtered.length - i}</td>
                <td className="subject">
                  <PostLink base={base} id={p.id}>
                    {p.title}
                  </PostLink>
                </td>
                <td>{p.author}</td>
                <td>{p.date}</td>
                <td>{p.views.toLocaleString()}</td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5}>{en ? "No results." : "검색 결과가 없습니다."}</td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div className="board-list-m">
        <ul>
          {filtered.map((p) => (
            <li key={p.id}>
              <div className="tit">
                {p.notice ? <span className="label">{en ? "Notice" : "공지"}</span> : null}
                <PostLink base={base} id={p.id}>
                  {p.title}
                </PostLink>
              </div>
              <div className="info">
                <span className="name">{p.author}</span> <span className="date">{p.date}</span>{" "}
                <span className="hit">
                  {en ? "Views" : "조회"} {p.views.toLocaleString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function BoardView({ posts, id, base }: { posts: Post[]; id: string; base: Base }) {
  const locale = useLocale();
  const en = locale === "en";
  const idx = posts.findIndex((p) => p.id === id);
  const post = posts[idx];
  if (!post) {
    return (
      <div className="board-view">
        <p>{en ? "Post not found." : "게시글을 찾을 수 없습니다."}</p>
        <div className="buttons">
          <span className="btn-pack medium">
            <ListLink base={base}>{en ? "List" : "목록"}</ListLink>
          </span>
        </div>
      </div>
    );
  }
  const prev = posts[idx - 1];
  const next = posts[idx + 1];

  return (
    <div className="board-view">
      <div className="board-view-tit">
        <h3>{post.title}</h3>
      </div>
      <div className="board-view-info">
        <span className="name">
          <strong>{post.author}</strong>
        </span>
        <span className="date">{post.date}</span>
        <span className="hit">
          <strong>{en ? "Views" : "조회수"}</strong> {post.views.toLocaleString()}
        </span>
      </div>
      <div className="board-view-cnt">
        <div className="fr-view" dangerouslySetInnerHTML={{ __html: post.body }} />
      </div>
      <div className="buttons">
        <div className="fr">
          <span className="btn-pack medium">
            <ListLink base={base}>{en ? "List" : "목록"}</ListLink>
          </span>
        </div>
      </div>
      <div className="board-prev-next">
        <dl className="prev">
          <dt>{en ? "Next" : "다음글"}</dt>
          <dd>{prev ? <PostLink base={base} id={prev.id}>{prev.title}</PostLink> : en ? "No next post." : "다음글이 없습니다."}</dd>
        </dl>
        <dl className="next">
          <dt>{en ? "Previous" : "이전글"}</dt>
          <dd>{next ? <PostLink base={base} id={next.id}>{next.title}</PostLink> : en ? "No previous post." : "이전글이 없습니다."}</dd>
        </dl>
      </div>
    </div>
  );
}
