import { useEffect, useState } from "react";
import { SubPage } from "@/components/SubPage";
import { BoardList, BoardView } from "@/components/BoardList";
import { listBoard, readPost } from "@/cms/api";
import type { Post } from "@/data/posts";

type Board = "gonggo" | "news";

export function LiveBoard({
  section,
  currentTo,
  board,
  seed,
  base,
}: {
  section: "esg" | "ir";
  currentTo: string;
  board: Board;
  seed: Post[];
  base: "/esg/news" | "/ir/notices";
}) {
  const [posts, setPosts] = useState(seed);
  useEffect(() => {
    listBoard({ data: { board } })
      .then((rows) => {
        if (rows.length) setPosts(rows);
      })
      .catch(() => {});
  }, [board]);
  return (
    <SubPage section={section} currentTo={currentTo}>
      <BoardList posts={posts} base={base} />
    </SubPage>
  );
}

export function LivePost({
  section,
  currentTo,
  board,
  id,
  seed,
  base,
}: {
  section: "esg" | "ir";
  currentTo: string;
  board: Board;
  id: string;
  seed: Post[];
  base: "/esg/news" | "/ir/notices";
}) {
  const [posts, setPosts] = useState(seed);
  const [files, setFiles] = useState<{ id: string; filename: string }[]>([]);
  useEffect(() => {
    readPost({ data: { board, id } })
      .then((res) => {
        if (!res.post) return;
        setFiles(res.files);
        setPosts((cur) => {
          const next = cur.filter((p) => p.id !== id);
          next.unshift(res.post!);
          return next;
        });
      })
      .catch(() => {});
  }, [board, id]);

  return (
    <SubPage section={section} currentTo={currentTo}>
      <BoardView posts={posts} id={id} base={base} />
      {files.length ? (
        <ul className="cms-files">
          {files.map((f) => (
            <li key={f.id}>
              <a href={`/files/${f.id}`}>{f.filename}</a>
            </li>
          ))}
        </ul>
      ) : null}
    </SubPage>
  );
}
