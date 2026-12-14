import { useEffect, useRef, useState } from "react";

export default function Type({ text }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let timer;
    const step = Math.max(1, Math.ceil(text.length / 45));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      timer = setInterval(() => {
        i += step;
        setN(i);
        if (i >= text.length) clearInterval(timer);
      }, 35);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); clearInterval(timer); };
  }, [text]);
  const arabic = /[\u0600-\u06FF]/;
  const join = arabic.test(text[n - 1] || "") && arabic.test(text[n] || "") ? "\u200d" : "";
  return (
    <span ref={ref}>
      {text.slice(0, n)}{join}
      {n < text.length && <><i className="caret" /><span style={{ visibility: "hidden" }}>{join}{text.slice(n)}</span></>}
    </span>
  );
}
