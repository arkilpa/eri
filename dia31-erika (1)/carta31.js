// Dia 31: sobre amb segell → carta → flors
window.openCarta31 = (() => {
  const css = document.createElement("style");
  css.textContent = `
  .c31{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;color:#3b2430;
    background:radial-gradient(circle at 50% 40%,#3a1b3b,#0b0610 70%,#000);font-family:Georgia,serif}
  .c31[open]{animation:c31in .8s both}
  .c31 *{box-sizing:border-box}
  .c31 i.p{position:absolute;top:-5vh;width:14px;height:11px;border-radius:80% 0 70% 30%;background:#f0b4bc;opacity:.7;animation:c31fall linear infinite;pointer-events:none}
  .c31-env{position:absolute;left:50%;top:50%;width:min(92vw,560px,100vh);aspect-ratio:3/2;translate:-50% -50%;perspective:1200px;border:0;padding:0;background:none;cursor:pointer;animation:c31float 3.5s ease-in-out infinite}
  .c31-env span{position:absolute;display:block}
  .c31-back{inset:0;background:#b9707f;border-radius:10px;box-shadow:0 30px 80px #000a,0 0 90px #f0a0b044}
  .c31-note{left:7%;right:7%;top:9%;bottom:7%;background:#fff7ee;border-radius:6px;transition:transform 1s .8s cubic-bezier(.2,.8,.2,1);z-index:1}
  .c31-front{inset:0;z-index:2;background:linear-gradient(#e9a9b4,#d98e9d);clip-path:polygon(0 0,50% 56%,100% 0,100% 100%,0 100%);border-radius:10px}
  .c31-flap{left:0;right:0;top:0;height:60%;z-index:3;background:linear-gradient(#f4bfc8,#e29aa8);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .9s ease,z-index 0s .45s}
  .c31-seal{left:50%;top:58%;width:19%;aspect-ratio:1;translate:-50% -50%;z-index:4;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b9415c,#6d1730);box-shadow:0 4px 12px #0007,inset 0 0 0 5px #0002;color:#ffd9d2;font-size:clamp(28px,7vw,48px);display:grid!important;place-items:center;transition:.4s}
  .c31-to{left:0;right:0;bottom:8%;z-index:4;text-align:center;font:italic clamp(20px,5vw,30px) Georgia,serif;color:#4d1f2e}
  .c31-hint{position:absolute;left:0;right:0;bottom:7vh;text-align:center;color:#ffe4e0;font-style:italic;font-size:1.15rem}
  .c31.opening .c31-env{animation:c31zoom .7s 1.9s forwards}
  .c31.opening .c31-flap{transform:rotateX(180deg);z-index:0}
  .c31.opening .c31-note{transform:translateY(-58%)}
  .c31.opening .c31-seal{opacity:0;scale:1.6}
  .c31.opening .c31-hint,.c31.opening .c31-to{opacity:0}
  .c31-letter{position:absolute;z-index:2;left:50%;top:50%;translate:-50% -50%;width:min(94vw,680px);max-height:92%;overflow:auto;padding:clamp(26px,6vw,56px);background:#fff7ee;border-radius:8px;box-shadow:0 30px 90px #000b,inset 0 0 0 10px #fff7ee,inset 0 0 0 11px #d99aa6;font-size:clamp(1.1rem,3.6vw,1.3rem);line-height:1.65;animation:c31rise 1.1s cubic-bezier(.16,1,.3,1) both}
  .c31-letter h2{font:italic 400 clamp(2.2rem,8vw,3.6rem)/1.1 Georgia,serif;margin:0 0 1rem;text-align:center}
  .c31-letter p{margin:0 0 1rem;animation:c31in 1s both}
  .c31-letter .s{text-align:right;font-style:italic}
  .c31-btn{display:block;margin:1.4rem auto 0;border:0;border-radius:99px;padding:14px 28px;background:#8e2942;color:#fff;font:1.1rem Georgia,serif;cursor:pointer}
  .c31-flowers{position:absolute;inset:0;background:#000;display:grid;place-items:center}
  .c31-flowers>*{grid-area:1/1;width:100%;height:100%;min-height:0;object-fit:contain}
  .c31-x{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top,0px));z-index:9;width:44px;height:44px;border-radius:50%;border:1px solid #fff6;background:#0008;color:#fff;font-size:24px;cursor:pointer}
  [hidden].c31-flowers,.c31 [hidden]{display:none!important}
  @keyframes c31in{from{opacity:0}}
  @keyframes c31float{50%{transform:translateY(-12px)}}
  @keyframes c31zoom{to{opacity:0;transform:scale(1.35)}}
  @keyframes c31rise{from{opacity:0;transform:translateY(45vh) scale(.6)}}
  @keyframes c31fall{to{transform:translate(12vw,112vh) rotate(720deg)}}
  @media(prefers-reduced-motion:reduce){.c31 *{animation-duration:.01s!important}.c31 i.p{display:none}}`;
  document.head.append(css);

  const box = document.createElement("dialog");
  box.className = "c31";
  box.setAttribute("aria-label", "La carta del dia 31");
  document.body.append(box);
  let timer;
  box.addEventListener("close", () => { clearTimeout(timer); box.innerHTML = ""; });

  return (entry) => {
    box.innerHTML = `
      <button class="c31-x" aria-label="Tancar">×</button>
      <button class="c31-env" aria-label="Obrir la carta">
        <span class="c31-back"></span><span class="c31-note"></span><span class="c31-front"></span>
        <span class="c31-flap"></span><span class="c31-seal">♥</span><span class="c31-to">Per a l’Erika</span>
      </button>
      <p class="c31-hint">Toca lo segell, amor</p>
      <article class="c31-letter" hidden><h2></h2><div></div><p class="s">Aarón ♥</p>
        <button class="c31-btn">Les teues flors</button></article>
      <div class="c31-flowers" hidden>
        <video class="loop" src="./fotos/dia-31-loop.mp4" muted loop playsinline preload="auto"></video>
        <video class="intro" src="./fotos/dia-31-intro.mp4" muted playsinline preload="auto" aria-label="Ram de flors de cirerer obrint-se davant la lluna"></video></div>`;
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("i");
      p.className = "p";
      p.style.cssText = `left:${Math.random() * 100}%;animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 15}s;scale:${.5 + Math.random()}`;
      box.append(p);
    }
    const q = (s) => box.querySelector(s);
    q("h2").textContent = entry.title;
    entry.text.forEach((text, i) => {
      const p = document.createElement("p");
      p.textContent = text;
      p.style.animationDelay = `${.6 + i * .7}s`;
      q(".c31-letter div").append(p);
    });
    q(".c31-x").onclick = () => box.close();
    q(".c31-env").onclick = () => {
      if (box.classList.contains("opening")) return;
      box.classList.add("opening");
      timer = setTimeout(() => {
        q(".c31-env").hidden = q(".c31-hint").hidden = true;
        q(".c31-letter").hidden = false;
      }, 2500);
    };
    q(".c31-btn").onclick = () => {
      q(".c31-letter").hidden = true;
      q(".c31-flowers").hidden = false;
      const intro = q(".intro"), loop = q(".loop");
      const still = () => {   // si el mòbil no deixa posar el vídeo
        const img = new Image();
        img.src = "./fotos/dia-31-flors.webp";
        img.alt = "Ram de flors de cirerer davant la lluna";
        q(".c31-flowers").replaceChildren(img);
      };
      loop.onplaying = () => { intro.style.visibility = "hidden"; };
      intro.onended = () => loop.play().catch(still);
      intro.onerror = still;
      intro.play().catch(still);
    };
    box.classList.remove("opening");
    box.showModal();
  };
})();
