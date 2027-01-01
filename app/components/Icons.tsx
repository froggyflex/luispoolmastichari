type SymbolName = "mark" | "calendar" | "chev" | "close" | "day" | "dusk" | "night" | "pin" | "expand";

export function Icon({name, className = "icon"}: {name: SymbolName; className?: string}) {
  return <svg aria-hidden="true" className={className}><use href={"#" + name} /></svg>;
}

export function IconSheet() {
  return (
    <svg className="defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <symbol id="mark" viewBox="0 0 64 54">
          <g stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round">
            <path d="M17 29a15 15 0 0 1 30 0M3 34c10-8 19 8 29 0s19 8 29 0M6 41c9-7 17 7 26 0s17 7 26 0M14 48c6-5 12 5 18 0s12 5 18 0"/>
            <path transform="rotate(-84 32 29)" d="M32 10V6"/>
            <path transform="rotate(-72 32 29)" d="M32 10V2"/>
            <path transform="rotate(-60 32 29)" d="M32 10V6"/>
            <path transform="rotate(-48 32 29)" d="M32 10V2"/>
            <path transform="rotate(-36 32 29)" d="M32 10V6"/>
            <path transform="rotate(-24 32 29)" d="M32 10V2"/>
            <path transform="rotate(-12 32 29)" d="M32 10V6"/>
            <path transform="rotate(0 32 29)" d="M32 10V2"/>
            <path transform="rotate(12 32 29)" d="M32 10V6"/>
            <path transform="rotate(24 32 29)" d="M32 10V2"/>
            <path transform="rotate(36 32 29)" d="M32 10V6"/>
            <path transform="rotate(48 32 29)" d="M32 10V2"/>
            <path transform="rotate(60 32 29)" d="M32 10V6"/>
            <path transform="rotate(72 32 29)" d="M32 10V2"/>
            <path transform="rotate(84 32 29)" d="M32 10V6"/>
          </g>
        </symbol>
        <symbol id="calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10.5h18M7.5 15h2m4 0h2"/></symbol>
        <symbol id="chev" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
        <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></symbol>
        <symbol id="day" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2m0-15.6-2.2 2.2M6.4 17.6l-2.2 2.2"/></symbol>
        <symbol id="dusk" viewBox="0 0 24 24"><path d="M2 16h20M6 20h12M6 16a6 6 0 1 1 12 0M12 3v3M4 7l2 2m12 0 2-2M1 12h2m18 0h2"/></symbol>
        <symbol id="night" viewBox="0 0 24 24"><path d="M10 3A9.2 9.2 0 1 0 21 14 8.6 8.6 0 0 1 10 3ZM18 3v5m-2.5-2.5h5"/></symbol>
        <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></symbol>
        <symbol id="expand" viewBox="0 0 24 24"><path d="M14 4h6v6M4 14v6h6M4 10V4h6m4 16h6v-6"/></symbol>
      </defs>
    </svg>
  );
}
