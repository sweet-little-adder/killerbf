import "./App.css";
import styled from "styled-components";

const Button = styled.button`
  appearance: none;
  display: grid;
  place-items: center;
  width: clamp(62px, 13dvh, 102px);
  aspect-ratio: 1;
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 22%;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;

  svg {
    display: block;
    width: 100%;
    overflow: visible;
    filter: drop-shadow(0 7px 6px #0009) drop-shadow(0 0 8px #a2e5f74d);
    transition: filter .18s ease, transform .18s ease;
  }

  @media (hover: hover) {
    &:hover svg { filter: drop-shadow(0 7px 7px #0009) drop-shadow(0 0 11px #a2e5f775); }
  }

  &:active svg { transform: translateY(3px); }
  &:focus-visible { outline: 1px solid #A2E5F7; outline-offset: 4px; }
  @media (prefers-reduced-motion: reduce) { svg { transition: none; } }
`;

const heart = "M48 73C45 73 41 70 36 66C25 57 12 44 12 29C12 14 29 8 40 16C44 19 46 22 48 22C50 22 52 19 56 16C67 8 84 14 84 29C84 44 71 57 60 66C55 70 51 73 48 73Z";

const roundedBase = "M12 29C11.5 35 12 42 16 49C21 59 29 68 37 75C41.5 79 44.5 82 48 82C51.5 82 54.5 79 59 75C67 68 75 59 80 49C84 42 84.5 35 84 29C79 20 65 21 48 30C31 21 17 20 12 29Z";

function Heart() {
  return (
    <Button type="button" aria-label="Heart">
      <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="heart-face" x1=".18" y1="0" x2=".86" y2="1">
            <stop stopColor="#e0faff" />
            <stop offset=".38" stopColor="#A2E5F7" />
            <stop offset="1" stopColor="#8ad4ea" />
          </linearGradient>
          <linearGradient id="heart-edge" x1="0" y1="34" x2="0" y2="82" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a5e1ee" />
            <stop offset=".59" stopColor="#89cadf" />
            <stop offset=".86" stopColor="#72b4cc" />
            <stop offset="1" stopColor="#5c97af" />
          </linearGradient>
        </defs>
        <path d={roundedBase} fill="url(#heart-edge)" stroke="url(#heart-edge)" strokeWidth=".8" strokeLinejoin="round" />
        <path d={heart} fill="url(#heart-face)" stroke="#dcfaff" strokeOpacity=".72" strokeWidth=".85" strokeLinejoin="round" />
      </svg>
    </Button>
  );
}

//function HeaderMenu() {
// <HeaderMenu>Home Story Gallery Roadmap Artist</HeaderMenu>;
//}  killerbf avenge killed gf 🦊ꃕ 
// moon princess, 
// x_x, 
// killer?, 
// bf investigate n revenge, 
// bf kills gf's family, 
// game story: 
// gf disappeared after years of psychologcal abuse by family, 
// gf finds bfs to help her cope.
//choose weapon
const Screen = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  display: grid;
  background: #000;
  overflow: clip;
  padding: env(safe-area-inset-top) 12px env(safe-area-inset-bottom);

  > .App-header {
    min-height: 0;
    min-width: 0;
  }

  .book-title {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: clamp(4px, 2vw, 16px);
    color: #A2E5F7;
    font-size: clamp(22px, min(16.2vw, 25dvh), 120px);
    line-height: 1.13;
    margin: clamp(8px, 4.5dvh, 30px) 0;
    white-space: nowrap;
  }

  .book-title > small {
    font-size: clamp(11px, 3.6vw, 16px);
    margin-top: .32em;
  }

  @media (max-height: 330px) {
    > .App-header { font-size: 14px; }
  }
`;

function App() {
  return (
    <Screen className="App transition-all select-none">
      <header className="App-header relative z-50 bg-[#000]/20">
        {/* <img src={john} style={{ width: "28vw", position:"absolute", top:"5rem" }}/> */}
        <div className="transition-all cursor-default hover:drop-shadow-[0_0px_8px_rgba(299,299,299,0.8)]">☁︎ ✦ ☾ </div> 
<div className="transition-all hover:drop-shadow-[0_0px_8px_rgba(299,299,299,0.8)] cursor-default">𝒴𝑜𝓊 𝒶𝓇𝑒 𝓈𝑜 𝒷𝑒𝒶𝓊𝓉𝒾𝒻𝓊𝓁 ༄࿔✧･ﾟ.· 𓃴</div>
        {/* <img src={logo}  className="App-logo" alt="logo" /> */}
        
        <div className="book-title cursor-default transition-all hover:drop-shadow-[0_0px_16px_rgba(162,229,247,0.3)]">𝙆𝙄𝙇𝙇𝙀𝙍𝘽𝙁<small>ⓒ</small></div>
        {/* <u>Please dont kill me</u> */}
        <Heart />
      </header>
    </Screen>
  );
}

export default App;
