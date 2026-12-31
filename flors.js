// Anima en directe les capes que genera el Python
window.Flors = (() => {
  let promesa;
  const prepara = () => promesa ||= new Promise((ok, ko) => {
    const w = new Worker("flors-worker.js?v=4");
    const falla = (m) => { promesa = null; w.terminate(); ko(m); };
    w.onerror = (e) => falla(e.message);
    w.onmessage = ({ data }) => {
      if (data.error) return falla(data.error);
      for (const c of data.capes) {
        c.img = document.createElement("canvas");
        c.img.width = c.pw; c.img.height = c.ph;
        c.img.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(c.pixels), c.pw, c.ph), 0, 0);
      }
      w.terminate(); ok(data.capes);
    };
  });

  async function mostra(caixa) {
    const cv = document.createElement("canvas"), g = cv.getContext("2d");
    const avis = document.createElement("p");
    avis.textContent = "Estan florint les teues flors…";
    avis.style.cssText = "align-self:center;height:auto;text-align:center;color:#ffd9e0;font-style:italic";
    caixa.replaceChildren(cv, avis);
    let capes;
    try { capes = await prepara(); }
    catch (e) { console.error(e); avis.textContent = "No s’han pogut obrir les flors. Tanca i torna-ho a provar."; return; }
    if (!cv.isConnected) return;
    avis.remove();
    const petals = capes.filter(c => c.nom === "petal"), ram = capes.filter(c => c.nom !== "petal");
    const pluja = Array.from({ length: 45 }, () => [Math.random(), Math.random(), Math.random(), Math.random()]);
    const espurnes = Array.from({ length: 40 }, () => [90 + Math.random() * 240, 200 + Math.random() * 220, Math.random() * 6]);
    let esclats = [], ratx = 0, vent = 0, t0;
    const limit = (x) => Math.max(0, Math.min(1, x));
    const creix = (x) => { x = limit(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };
    const mapa = () => { const k = Math.min(cv.width / 413, cv.height / 734); return [k, (cv.width - 413 * k) / 2, (cv.height - 734 * k) / 2]; };
    cv.style.touchAction = "none";
    cv.onpointermove = (e) => { ratx = (e.offsetX / cv.clientWidth - .5) * 2; };
    cv.onpointerdown = (e) => {
      const [k, dx, dy] = mapa(), r = devicePixelRatio;
      for (let i = 0; i < 18; i++) esclats.push({ x: (e.offsetX * r - dx) / k, y: (e.offsetY * r - dy) / k,
        vx: (Math.random() - .5) * 160, vy: -Math.random() * 140, v: 2 });
    };
    function petal(i, x, y, mida, gir) {
      const c = petals[i % 3];
      g.save(); g.translate(x, y); g.rotate(gir); g.scale(mida, mida * (.35 + .65 * Math.abs(Math.cos(gir * 1.7))));
      g.drawImage(c.img, c.ox, c.oy, c.w, c.h); g.restore();
    }
    let abans;
    function pinta(ara) {
      if (!cv.isConnected || caixa.hidden) return;
      t0 ||= ara;
      const t = (ara - t0) / 1000, dt = Math.min(.05, (ara - (abans || ara)) / 1000); abans = ara;
      const W = Math.round(cv.clientWidth * devicePixelRatio), H = Math.round(cv.clientHeight * devicePixelRatio);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const [k, dx, dy] = mapa();
      vent += (ratx - vent) * .03;
      const balanceig = .025 * Math.sin(t * 1.3) + .06 * vent;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
      g.setTransform(k, 0, 0, k, dx, dy);
      const halo = g.createRadialGradient(140, 262, 60, 140, 262, 190 + 15 * Math.sin(t));
      halo.addColorStop(0, "#e296a055"); halo.addColorStop(1, "#e296a000");
      g.globalAlpha = limit(t / 3); g.fillStyle = halo; g.fillRect(-100, 0, 500, 550); g.globalAlpha = 1;
      let nf = 0, nl = 0;
      for (const c of ram) {
        let x = c.x, y = c.y, s = limit((t - .5) / 1.5), gir = 0;
        if (c.nom === "lluna") { y += 120 * (1 - limit(t / 3)) ** 2; s = limit(t / 2); }
        if (c.nom === "fulla") { s = creix((t - 1.6 - nl * .1) / .9); gir = .1 * Math.sin(t * 2 + nl++); }
        if (c.nom === "flor") {
          const q = (t - 2 - nf * .15) / 1.1;
          s = creix(q) * (1 + .03 * Math.sin(t * 2.2 + nf));
          gir = .12 * Math.sin(t * 1.4 + nf * 1.7) - 2.2 * (1 - limit(q)) ** 2; nf++;
        }
        if (c.nom === "llac") { s = creix(t - 4.5); gir = .06 * Math.sin(t * 2); }
        if (c.nom === "cinta") { s = limit((t - 4.7) / 1.2); gir = .13 * Math.sin(t * 2.3 + c.w) + .1 * vent; }
        if (s <= .01) continue;
        g.save();
        if (c.nom !== "lluna") {
          g.translate(265, 516); g.rotate(balanceig);
          if (["darrere", "tiges", "branques", "paper", "faldilla"].includes(c.nom)) g.scale(s, s);
          g.translate(-265, -516);
        }
        g.translate(x, y); g.rotate(gir);
        if (["lluna", "fulla", "flor", "llac", "cinta"].includes(c.nom)) g.scale(s, s);
        g.drawImage(c.img, c.ox, c.oy, c.w, c.h);
        g.restore();
      }
      g.fillStyle = "#ffeeea";
      for (const [x, y, f] of espurnes) {
        const l = Math.max(0, Math.sin(t * 1.8 + f * 3)) ** 8 * limit(t - 5), r = 7 * l;
        g.fillRect(x - r, y - .4, 2 * r, .8); g.fillRect(x - .4, y - r, .8, 2 * r);
      }
      pluja.forEach(([a, b, c, d], i) => {
        const y = (b + t * (.04 + .05 * d)) % 1;
        g.globalAlpha = limit((t - 3 - 3 * c) / 1.5);
        petal(i, a * 520 - 55 + 30 * Math.sin(t + 6 * c) + 40 * vent * y, y * 820 - 40, .4 + .7 * d, t * (c - .5) * 3 + 6 * a);
      });
      esclats = esclats.filter(p => (p.v -= dt) > 0);
      esclats.forEach((p, i) => {
        p.vy += 140 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        g.globalAlpha = limit(p.v); petal(i, p.x, p.y, .6, p.v * 4 + i);
      });
      g.globalAlpha = 1;
      g.textAlign = "center"; g.font = "italic 20px Georgia"; g.fillStyle = "#ffd9e0"; g.fillText("Per a l’Erika", 206, 690);
      g.font = "10px Georgia"; g.fillStyle = "#97808a"; g.fillText("flors: diamondart.dev", 206, 708);
      requestAnimationFrame(pinta);
    }
    requestAnimationFrame(pinta);
  }
  return { prepara, mostra };
})();
