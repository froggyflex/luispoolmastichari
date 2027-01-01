import { useEffect, useRef, useState } from "react";
import type { Language } from "../content";
import { island } from "../island";
import { mountPoolEffects } from "./poolEffects";
import { Icon } from "./Icons";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function useIslandMotion(lang: Language, moment: string) {
  const effects = useRef<ReturnType<typeof mountPoolEffects> | null>(null);
  useEffect(() => {
    document.documentElement.lang = lang;
    const controller = new AbortController();
    const { signal } = controller;
    const home = document.getElementById("top")!;
    const welcome = document.getElementById("welcome")!;
    const place = document.querySelector<HTMLElement>(".location-photo")!;
    const header = document.querySelector("header")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const anchors = [...header.querySelectorAll<HTMLAnchorElement>("nav a[href^='#']")];
    let frame = 0;
    effects.current = mountPoolEffects(signal);

    function draw() {
      frame = 0;
      const vh = innerHeight;
      const y = scrollY;
      const motion = !reduced.matches;
      const heroH = home.offsetHeight;
      const a = welcome.getBoundingClientRect();
      const g = place.getBoundingClientRect();
      const current = anchors.filter(link => {
        const section = document.getElementById(link.hash.slice(1));
        return section && section.getBoundingClientRect().top < vh * .44;
      }).pop();
      header.dataset.solid = String(y > 60);
      anchors.forEach(link => link.classList.toggle("active", link === current));
      const v = motion ? clamp(y / heroH) : 0;
      home.style.setProperty("--lift", v * heroH * .48 + "px");
      home.style.setProperty("--magnify", String(1 + v * .28));
      home.style.setProperty("--drift", -v * heroH * .16 + "px");
      home.style.setProperty("--away", String(clamp(1 - v * 2.35)));
      const t = motion ? clamp((vh - a.top) / (vh + a.height)) : .5;
      welcome.style.setProperty("--a", (t - .5) * -178 + "px");
      welcome.style.setProperty("--b", (t - .5) * 210 + "px");
      place.style.setProperty("--shift", motion ? (clamp((vh - g.top) / (vh + g.height)) - .5) * 11 + "%" : "0%");
      effects.current?.scroll(t, y < heroH, a.bottom > 0 && a.top < vh);
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    window.addEventListener("scroll", queue, { passive: true, signal });
    window.addEventListener("resize", queue, { signal });
    reduced.addEventListener("change", queue, { signal });
    queue();
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      effects.current = null;
    };
  }, [lang]);
  useEffect(() => effects.current?.onSceneChange(), [moment]);
}

export function Heading({ children, wrap = false }: { children: string; wrap?: boolean }) {
  const [start, end] = children.split("|");
  return <h2>{start}{wrap ? <br /> : " "}<em>{end}</em></h2>;
}

export function PoolStory({ lang }: { lang: Language }) {
  const section = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);
  const t = island[lang];
  const [title, body] = t.poolScenes[scene];
  const names = [t.morning, t.evening, t.after];

  useEffect(() => {
    const pool = section.current!;
    const pin = pool.querySelector<HTMLElement>(".pool-pin")!;
    const photos = pool.querySelectorAll<HTMLElement>(".day-photographs img");
    let frame = 0;
    function paint() {
      frame = 0;
      const distance = pool.offsetHeight - pin.offsetHeight;
      // The short and reduced-motion layouts are controlled by buttons alone.
      if (distance <= 1) {
        photos.forEach(photo => {
          photo.style.removeProperty("opacity");
          photo.style.removeProperty("--edge-y");
        });
        return;
      }
      const t = clamp(-pool.getBoundingClientRect().top / distance);
      [clamp(4 * (t - .125)), clamp(4 * (t - .625))].forEach((amount, i) => {
        photos[i+1].style.opacity = amount > 0 ? "1" : "0";
        photos[i+1].style.setProperty("--edge-y", (amount * 116 - 16) + "%");
      });
      pool.style.setProperty("--zoom", String(1.14 - .14 * t));
      setScene(t < .25 ? 0 : t < .75 ? 1 : 2);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(pool);
    observer.observe(pin);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  function jump(i: number) {
    const pool = section.current!;
    const distance = pool.offsetHeight - pool.querySelector<HTMLElement>(".pool-pin")!.offsetHeight;
    if (distance <= 1) setScene(i);
    else window.scrollTo({ top: scrollY + pool.getBoundingClientRect().top + distance * i / 2, behavior: "smooth" });
  }
  return (
    <section id="pool" ref={section} className="pool">
      <div className="pool-pin">
        <div className="day-photographs">
          {["pool-day-main", "pool-sunset", "pool-night"].map((id, i) => (
            <img key={id} src={"/media/hotel/" + id + ".jpg"} className={i === scene ? "current" : ""} loading="lazy" alt="" />
          ))}
        </div>
        <div className="pool-content">
          <p className="eyebrow">{lang === "it" ? "Piscina e bar" : "Pool & Bar"}</p>
          <Heading key={title}>{title}</Heading>
          <p key={body} className="text">{body}</p>
          <a className="pill light" href={lang === "it" ? "/menu/italian" : "/menu"}>{t.menu}</a>
        </div>
        <div className="pool-bottom">
          <div className="chapters">
            {(["day", "dusk", "night"] as const).map((icon, i) => (
              <button key={icon} type="button" aria-pressed={i === scene} onClick={() => jump(i)}>
                <Icon name={icon} /><span>{names[i]}</span>
              </button>
            ))}
          </div>
          <span>{t.hours}</span>
        </div>
      </div>
    </section>
  );
}
