import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { copy, type Language } from "../content";
import { island, photos, roomPhotos } from "../island";
import { Icon } from "./Icons";
import { Heading } from "./IslandMotion";

const wrap = (n: number, length = photos.length) => (n % length + length) % length;
type PhotoProps = { lang: Language; open: (index: number) => void };

function useSwipe(change: (step: number) => void, preview?: (offset: number) => void) {
  const start = useRef<number | null>(null);
  const dragged = useRef(false);
  return {
    onPointerDown(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      start.current = e.clientX;
      dragged.current = false;
    },
    onPointerMove(e: PointerEvent) {
      if (start.current === null || !e.isPrimary) return;
      const dx = e.clientX - start.current;
      if (Math.abs(dx) <= 8) return;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      preview?.(dx);
    },
    onPointerUp(e: PointerEvent) {
      if (start.current === null || !e.isPrimary) return;
      const dx = e.clientX - start.current;
      start.current = null;
      preview?.(0);
      if (Math.abs(dx) > 32) change(dx < 0 ? 1 : -1);
    },
    onPointerCancel() { start.current = null; preview?.(0); },
    onClickCapture(e: React.MouseEvent) {
      if (dragged.current && e.detail) {
        e.preventDefault();
        e.stopPropagation();
        dragged.current = false;
      }
    },
  };
}

function PhotoButtons({ lang, children, change, className }: {
  lang: Language; children: React.ReactNode; change: (step: number) => void; className: string;
}) {
  const t = copy[lang].gallery;
  return (
    <div className={className}>
      <button className="circle prev" type="button" onClick={() => change(-1)} aria-label={t.previous}><Icon name="chev" /></button>
      {children}
      <button className="circle next" type="button" onClick={() => change(1)} aria-label={t.next}><Icon name="chev" /></button>
    </div>
  );
}

export function Stays({ lang, open, onEnquire }: PhotoProps & {onEnquire: (room: number) => void}) {
  const t = copy[lang];
  const d = island[lang];
  const [room, setRoom] = useState(0);
  const [frame, setFrame] = useState(0);
  const list = roomPhotos[room];
  const current = list[frame];
  const stay = room === 2 ? {
    title: t.contact.options[3], label: t.houses.eyebrow, body: t.houses.body, features: t.houses.points
  } : t.stays[room];
  const step = (delta: number) => setFrame(n => wrap(n + delta, list.length));
  const swipe = useSwipe(step);
  const choose = (index: number) => { setRoom(index); setFrame(0); };

  useEffect(() => {
    const sync = () => {
      if (location.hash === "#houses") choose(2);
      if (location.hash === "#stay") choose(0);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="stay" className="stays padded">
      <span id="houses" aria-hidden="true" />
      <div className="section-head">
        <Heading>{d.find}</Heading>
        <div className="tabs" role="group" aria-label={t.nav.stay}>
          {d.roomTabs.map((name, i) => <button key={name} type="button" aria-pressed={i === room} onClick={() => {
            choose(i);
            if (i === 2 || location.hash === "#houses") history.replaceState(history.state, "", i === 2 ? "#houses" : "#stay");
          }}>{name}</button>)}
        </div>
      </div>
      <div className="room">
        <div className="room-view">
          <button type="button" className="room-open" aria-label={t.gallery.open} onClick={() => open(current)} {...swipe}>
            <img key={current} src={photos[current].src} loading="lazy" alt={photos[current].caption[lang]} draggable={false} />
            <Icon name="expand" />
          </button>
          <PhotoButtons className="room-controls" lang={lang} change={step}>
            <span id="room-count">{frame + 1} / {list.length}</span>
          </PhotoButtons>
        </div>
        <div className="room-description" key={room} aria-live="polite">
          <p className="eyebrow">{stay.label}</p>
          <h3>{stay.title}</h3>
          <p className="text">{stay.body}</p>
          <ul id="features">{stay.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          <a className="pill dark" href="#contact" onClick={() => onEnquire(room)}>{d.enquire}</a>
          {room === 2 && <a className="line houses-link" href="https://houses.luispoolmastichari.com/" target="_blank" rel="noreferrer">{d.houseLink}</a>}
        </div>
      </div>
    </section>
  );
}

export function Gallery({ lang, open }: PhotoProps) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const active = useRef<HTMLButtonElement>(null);
  const rotate = (step: number) => setIndex(n => wrap(n + step));
  const swipe = useSwipe(rotate, dx => setDrag(Math.max(-1, Math.min(1, dx / (active.current?.offsetWidth || 320)))));
  return (
    <section id="gallery" className="gallery">
      <p className="eyebrow">{copy[lang].nav.gallery}</p>
      <Heading>{island[lang].postcards}</Heading>
      <div id="deck" className={drag ? "dragging" : ""} {...swipe}>
        {photos.map((photo, i) => {
          const delta = wrap(i - index + Math.floor(photos.length / 2)) - Math.floor(photos.length / 2);
          if (Math.abs(delta) > 3) return null;
          const x = delta + drag;
          const style = {
            "--i": x, "--depth": Math.abs(x), zIndex: 5 - Math.abs(delta),
            opacity: Math.max(0, Math.min(1, 3 - Math.abs(x))),
            pointerEvents: Math.abs(delta) > 2 ? "none" : "auto",
          } as CSSProperties;
          return (
            <button type="button" key={photo.src} ref={delta === 0 ? active : null} style={style}
              aria-current={delta === 0} tabIndex={delta === 0 ? 0 : -1}
              aria-label={copy[lang].gallery.open + " · " + photo.caption[lang]}
              onClick={() => delta === 0 ? open(i) : setIndex(i)}
              onKeyDown={e => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                rotate(e.key === "ArrowRight" ? 1 : -1);
                requestAnimationFrame(() => active.current?.focus({ preventScroll: true }));
              }}>
              <img src={photo.src} loading="lazy" alt="" draggable={false} />
            </button>
          );
        })}
      </div>
      <PhotoButtons className="deck-tools" lang={lang} change={rotate}>
        <p id="caption" aria-live="polite">{photos[index].caption[lang]}</p>
      </PhotoButtons>
    </section>
  );
}

export function Viewer({ lang, initial, close }: { lang: Language; initial: number; close: () => void }) {
  const [index, setIndex] = useState(initial);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (delta: number) => setIndex(n => wrap(n + delta));
  const swipe = useSwipe(step);
  const photo = photos[index];
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog id="viewer" ref={dialog} aria-labelledby="viewer-label" onCancel={close}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}>
      <button type="button" className="circle close" onClick={close} aria-label={copy[lang].gallery.close}><Icon name="close" /></button>
      <div className="viewer-main" {...swipe}>
        <img key={index} src={photo.src} alt={photo.caption[lang]} draggable={false} />
      </div>
      <PhotoButtons className="viewer-tools" lang={lang} change={step}>
        <div aria-live="polite"><span id="viewer-label">{photo.caption[lang]}</span><small>{index + 1} / {photos.length}</small></div>
      </PhotoButtons>
    </dialog>
  );
}
