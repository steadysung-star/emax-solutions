import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({
  component: Login,
  head: () => ({ meta: [{ title: "관리자 로그인 | 이맥솔루션" }] }),
});

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("관리자");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      const res =
        mode === "up"
          ? await authClient.signUp.email({ email, password, name })
          : await authClient.signIn.email({ email, password });
      if (res.error) {
        setError(res.error.message || "로그인에 실패했습니다.");
        return;
      }
      await navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "로그인에 실패했습니다.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="cms-login">
      <form onSubmit={submit}>
        <p>EMAX SOLUTIONS</p>
        <h1>관리자</h1>
        {!authEnabled ? (
          <p className="cms-muted">로그인이 꺼져 있습니다.</p>
        ) : (
          <>
            <label>
              이메일
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" />
            </label>
            {mode === "up" ? (
              <label>
                이름
                <input value={name} onChange={(e) => setName(e.target.value)} required />
              </label>
            ) : null}
            <label>
              비밀번호
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="current-password" />
            </label>
            {error ? <p className="cms-error">{error}</p> : null}
            <button type="submit" disabled={pending}>
              {pending ? "확인 중" : mode === "up" ? "첫 관리자 만들기" : "로그인"}
            </button>
            <button type="button" className="cms-text" onClick={() => setMode(mode === "in" ? "up" : "in")}>
              {mode === "in" ? "처음이면 계정을 만듭니다" : "이미 계정이 있습니다"}
            </button>
            <div className="cms-or">또는</div>
            {GROK_PROVIDERS.map((p) => (
              <button key={p.providerId} type="button" className="cms-ghost" onClick={() => signIn(p.providerId, { callbackURL: "/admin" })}>
                {p.label}로 계속
              </button>
            ))}
          </>
        )}
      </form>
    </main>
  );
}
