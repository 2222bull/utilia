/* Historias de la carta: tarjetas con historias + espacio para que el dueño cuente la suya (demo editable, se guarda en este navegador). */
window.Stories = (() => {
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  return {
    mount(o) {
      const root = document.querySelector(o.el), key = o.key + "-historias";
      let own = []; try { own = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
      const save = () => { try { localStorage.setItem(key, JSON.stringify(own)); } catch (e) {} };
      root.innerHTML = `<div class="st-in"><div class="st-top"><div><h2>${esc(o.title || "Historias de la carta")}</h2><p>${esc(o.lead || "")}</p></div>
        <div class="st-nav"><button type="button" data-n="-1" aria-label="Anterior">←</button><button type="button" data-n="1" aria-label="Siguiente">→</button></div></div>
        <div class="st-rail" tabindex="0" aria-label="Historias"></div><p class="st-note">${esc(o.note || "")}</p></div>
        <div class="st-bg" role="dialog" aria-modal="true"><div class="st-box"><button class="st-x" type="button" aria-label="Cerrar">✕</button><div class="st-inner"></div></div></div>`;
      const rail = root.querySelector(".st-rail"), bg = root.querySelector(".st-bg"), inner = root.querySelector(".st-inner");
      const pic = (s, cover) => `<div class="st-pic">${s.img ? `<img class="${cover ? "cover" : ""}" src="${esc(s.img)}" alt="">` : ""}${s.kick ? `<span class="st-kick">${esc(s.kick)}</span>` : ""}</div>`;
      function render() {
        const cards = [
          ...own.map((s, i) => `<button type="button" class="st-card" data-own="${i}">${pic({ img: s.img, kick: o.ownKick || "Nuestra historia" }, true)}<div class="st-tx"><h3>${esc(s.t)}</h3><p>${esc(s.body.slice(0, 120))}${s.body.length > 120 ? "…" : ""}</p><span class="st-more">Leer</span></div></button>`),
          ...o.items.map((s, i) => `<button type="button" class="st-card" data-i="${i}">${pic(s)}<div class="st-tx"><h3>${esc(s.t)}</h3><p>${esc(s.teaser)}</p><span class="st-more">Leer la historia</span></div></button>`),
          `<button type="button" class="st-card st-own" data-new="1"><div class="st-pic"><span class="st-plus">+</span></div><div class="st-tx"><h3>${esc(o.ownTitle || "Tu historia acá")}</h3><p>${esc(o.ownText || "Este espacio es del local: cómo empezó, quién cocina, de dónde vienen los ingredientes. Probá escribir una historia y mirá cómo queda.")}</p><span class="st-more">Escribir una historia</span></div></button>`
        ];
        rail.innerHTML = cards.join("");
      }
      function open(html) { inner.innerHTML = html; bg.classList.add("on"); document.body.style.overflow = "hidden"; setTimeout(() => { const f = inner.querySelector("input,button.st-btn"); f && f.focus(); }, 50); }
      function close() { bg.classList.remove("on"); document.body.style.overflow = ""; }
      function read(s, i) {
        open(`${pic({ img: s.img })}<div class="st-body">${s.kick ? `<span class="st-kick">${esc(s.kick)}</span>` : ""}<h3>${esc(s.t)}</h3>${s.body.map((p) => `<p>${esc(p)}</p>`).join("")}
          <div class="st-go">${s.tryId ? `<button type="button" class="st-btn" data-try="${i}">${esc(s.tryLabel || "Ver en la carta")}</button>` : ""}<button type="button" class="st-btn alt" data-close="1">Cerrar</button></div></div>`);
      }
      function readOwn(i) {
        const s = own[i];
        open(`${pic({ img: s.img, kick: o.ownKick || "Nuestra historia" }, true)}<div class="st-body"><h3>${esc(s.t)}</h3>${s.body.split(/\n+/).map((p) => `<p>${esc(p)}</p>`).join("")}
          <div class="st-go"><button type="button" class="st-btn alt" data-edit="${i}">Editar</button><button type="button" class="st-btn alt" data-close="1">Cerrar</button></div></div>`);
      }
      let draftImg = "";
      function edit(i) {
        const s = i == null ? { t: "", body: "", img: "" } : own[i]; draftImg = s.img || "";
        open(`<div class="st-body"><span class="st-kick">${i == null ? "Nueva historia" : "Editar historia"}</span><h3>Contá algo del local</h3>
          <form class="st-form"><label>Título<input name="t" maxlength="70" required value="${esc(s.t)}" placeholder="Cómo empezó todo"></label>
          <label>Texto<textarea name="b" maxlength="1200" required placeholder="Abrimos en 2019 con una plancha y muchas ganas…">${esc(s.body)}</textarea></label>
          <div class="st-file"><label>Foto (opcional)<input type="file" name="f" accept="image/*"></label>${draftImg ? `<img src="${esc(draftImg)}" alt="">` : ""}</div>
          <div class="st-go"><button class="st-btn" type="submit">Publicar en la web</button><button type="button" class="st-btn alt" data-close="1">Cancelar</button>${i == null ? "" : `<button type="button" class="st-del" data-del="${i}">Borrar esta historia</button>`}</div></form>
          <p class="st-note">Demo: se guarda solo en este navegador. En la versión del local, el dueño la carga desde su panel y la ven todos.</p></div>`);
        const f = inner.querySelector("form");
        f.f.onchange = () => { const file = f.f.files[0]; if (!file) return; const img = new Image(), url = URL.createObjectURL(file);
          img.onload = () => { const s2 = Math.min(1, 900 / Math.max(img.width, img.height)), c = document.createElement("canvas"); c.width = img.width * s2; c.height = img.height * s2; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); draftImg = c.toDataURL("image/jpeg", .8); URL.revokeObjectURL(url); const prev = inner.querySelector(".st-file img"); if (prev) prev.src = draftImg; else inner.querySelector(".st-file").insertAdjacentHTML("beforeend", `<img src="${draftImg}" alt="">`); };
          img.src = url; };
        f.onsubmit = (e) => { e.preventDefault(); const t = f.t.value.trim(), b = f.b.value.trim(); if (!t || !b) return; const item = { t, body: b, img: draftImg };
          if (i == null) own.unshift(item); else own[i] = item; save(); render(); close(); rail.scrollTo({ left: 0, behavior: "smooth" }); };
      }
      rail.addEventListener("click", (e) => { const c = e.target.closest(".st-card"); if (!c) return; if (c.dataset.new) edit(null); else if (c.dataset.own) readOwn(+c.dataset.own); else read(o.items[+c.dataset.i], +c.dataset.i); });
      inner.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.close) close();
        if (b.dataset.try) { const s = o.items[+b.dataset.try]; close(); o.onTry && o.onTry(s.tryId); }
        if (b.dataset.edit) edit(+b.dataset.edit);
        if (b.dataset.del) { own.splice(+b.dataset.del, 1); save(); render(); close(); } });
      root.querySelector(".st-x").onclick = close; bg.addEventListener("click", (e) => { if (e.target === bg) close(); });
      addEventListener("keydown", (e) => { if (e.key === "Escape" && bg.classList.contains("on")) close(); });
      root.querySelector(".st-nav").onclick = (e) => { const b = e.target.closest("button"); if (b) rail.scrollBy({ left: +b.dataset.n * Math.min(340, rail.clientWidth * .85), behavior: "smooth" }); };
      render();
    }
  };
})();
