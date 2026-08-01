import { useEffect, useState } from "react";
const submark = "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618644/vla/vla-submark.png";

export function SiteLoader() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const finish = () => {
      setDone(true);
      window.setTimeout(() => setHidden(true), 500);
    };
    if (document.readyState === "complete") {
      const t = window.setTimeout(finish, 400);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", finish);
    return () => window.removeEventListener("load", finish);
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden={done}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[color:var(--vla-black)] transition-opacity duration-500 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          src={submark}
          alt="Visionnaire Leadership Academy"
          className="h-16 w-auto object-contain md:h-20"
        />
        <div className="mt-8 h-[2px] w-[180px] overflow-hidden bg-[color:var(--line-dark)] md:w-[240px]">
          <div className="h-full w-1/2 animate-loader-bar bg-[color:var(--gold)]" />
        </div>
      </div>
    </div>
  );
}
