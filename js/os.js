// MaxOS: boot, menubar, window manager, apps, terminal.
(() => {
  const M = window.MAX;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  };
  const phone = () => matchMedia("(max-width: 760px)").matches;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- boot ---------- */
  const BOOT = [
    "MaxOS 26.12 (aarch64) · kernel max-6.1",
    "[ <b>ok</b> ] mounting /home/max",
    "[ <b>ok</b> ] brambled up · 0 sessions lost overnight",
    "[ <b>ok</b> ] waking the agent crew · claude, agy",
    "[ <b>ok</b> ] loading world model ........ latent",
    "[ <b>ok</b> ] compiling wallpaper shaders",
    "[ <b>ok</b> ] night-owl mode · on",
    "",
    "login: max",
  ];
  const boot = $("#boot");
  let booted = false;
  const finishBoot = () => {
    if (booted) return;
    booted = true;
    boot.classList.add("done");
    setTimeout(() => boot.classList.add("gone"), 600);
    sessionStorage.setItem("maxos.booted", "1");
    afterBoot();
  };
  async function runBoot() {
    if (sessionStorage.getItem("maxos.booted") || still || location.search.includes("boot=0")) { boot.classList.add("done", "gone"); booted = true; afterBoot(); return; }
    const log = $("#bootlog");
    for (const line of BOOT) {
      if (booted) return;
      log.innerHTML += line + "\n";
      await wait(line ? 120 + Math.random() * 110 : 60);
    }
    await wait(200);
    if (booted) return;
    boot.classList.add("mark");
    await wait(900);
    finishBoot();
  }
  $("#bootskip").addEventListener("click", finishBoot);
  boot.addEventListener("click", finishBoot);
  addEventListener("keydown", () => { if (!booted) finishBoot(); }, { capture: true });

  /* ---------- menubar ---------- */
  const clock = () => {
    const t = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    $("#barClock").textContent = t + " IST";
  };
  clock(); setInterval(clock, 15000);
  $("#barLoc").textContent = "HYD";
  $("#heroWhere").textContent = M.where.toLowerCase();
  $("#heroSchool").textContent = `${M.legal} · ${M.school}`;

  const menu = $("#menu"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", e => { e.stopPropagation(); menu.hidden = !menu.hidden; menuBtn.setAttribute("aria-expanded", String(!menu.hidden)); });
  addEventListener("click", () => { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); });
  menu.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b?.dataset.action === "reboot") { sessionStorage.removeItem("maxos.booted"); location.reload(); }
  });

  /* ---------- hero: rolling line + glitch ---------- */
  const ROLL = [
    "build remote OSes for AI agents",
    "run a crew of agents on one cloud box",
    "distill transformers into spiking nets",
    "teach EVs to brake with RL",
    "chase world models",
    "write shaders for fun",
    "sim race when nobody's watching",
  ];
  async function roll() {
    const el = $("#roll");
    if (still) return;
    let i = 0;
    for (;;) {
      await wait(2600);
      const cur = el.textContent;
      for (let k = cur.length; k >= 0; k--) { el.textContent = cur.slice(0, k); await wait(18); }
      i = (i + 1) % ROLL.length;
      const next = ROLL[i];
      for (let k = 1; k <= next.length; k++) { el.textContent = next.slice(0, k); await wait(34 + Math.random() * 30); }
    }
  }
  const mark = $(".mark");
  const glitch = () => { mark.classList.remove("glitch"); void mark.offsetWidth; mark.classList.add("glitch"); setTimeout(() => mark.classList.remove("glitch"), 400); };
  mark.addEventListener("pointerenter", glitch);
  if (!still) setInterval(() => { if (!document.hidden) glitch(); }, 7000);

  /* ---------- window manager ---------- */
  const layer = $("#windows");
  const wins = new Map();
  let z = 20, cascade = 0;

  function focusWin(win) {
    $$(".win.focus").forEach(w => w.classList.remove("focus"));
    win.classList.add("focus");
    win.style.zIndex = ++z;
    $("#barApp").textContent = win.dataset.title;
  }
  function syncDock() {
    $$("#dock button").forEach(b => b.classList.toggle("running", wins.has(b.dataset.open)));
  }
  function closeWin(id) {
    const win = wins.get(id);
    if (!win) return;
    wins.delete(id);
    win.classList.add("closing");
    setTimeout(() => win.remove(), 170);
    syncDock();
    const top = [...wins.values()].filter(w => !w.hidden).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
    if (top) focusWin(top); else $("#barApp").textContent = "Desktop";
  }

  function open(id, arg) {
    const app = APPS[id];
    if (!app) return;
    let win = wins.get(id);
    if (win) {
      win.hidden = false;
      focusWin(win);
      app.update?.(win, arg);
      return win;
    }
    const W = Math.min(app.w, innerWidth - 24), H = Math.min(app.h, innerHeight - 90);
    const left = Math.max(8, Math.min(innerWidth - W - 8, (innerWidth - W) / 2 + (app.dx || 0) + cascade * 26));
    const top = Math.max(8, Math.min(innerHeight - H - 60, (innerHeight - H) / 2 - 40 + (app.dy || 0) + cascade * 22));
    cascade = (cascade + 1) % 5;

    const body = h("div", { class: "win-body" });
    win = h("section", { class: "win", role: "dialog", "aria-label": app.title, "data-title": app.title },
      h("div", { class: "win-bar" },
        h("div", { class: "lights" },
          h("button", { class: "l-close", "aria-label": "Close", onclick: e => { e.stopPropagation(); closeWin(id); } }),
          h("button", { class: "l-min", "aria-label": "Minimize", onclick: e => { e.stopPropagation(); win.hidden = true; } }),
          h("button", { class: "l-max", "aria-label": "Maximize", onclick: e => { e.stopPropagation(); win.classList.toggle("max"); } })),
        h("div", { class: "win-title" }, app.title)),
      body);
    Object.assign(win.style, { left: left + "px", top: top + "px", width: W + "px", height: H + "px" });
    win.addEventListener("pointerdown", () => focusWin(win));
    drag(win, $(".win-bar", win));
    $(".win-bar", win).addEventListener("dblclick", e => { if (!e.target.closest("button")) win.classList.toggle("max"); });
    layer.append(win);
    wins.set(id, win);
    app.render(body, win, arg);
    focusWin(win);
    syncDock();
    return win;
  }

  function drag(win, handle) {
    let sx, sy, ox, oy, on = false;
    handle.addEventListener("pointerdown", e => {
      if (phone() || e.target.closest("button") || win.classList.contains("max")) return;
      on = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener("pointermove", e => {
      if (!on) return;
      const x = Math.max(-win.offsetWidth + 80, Math.min(innerWidth - 80, ox + e.clientX - sx));
      const y = Math.max(0, Math.min(innerHeight - 70, oy + e.clientY - sy));
      win.style.left = x + "px"; win.style.top = y + "px";
    });
    const stop = () => { on = false; };
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open]");
    if (b) { e.preventDefault(); open(b.dataset.open, b.dataset.arg); menu.hidden = true; }
  });
  addEventListener("keydown", e => {
    if (!booted) return;
    const typing = e.target.matches("input, textarea");
    if (e.key === "Escape") {
      const f = $(".win.focus");
      if (f) closeWin([...wins.entries()].find(([, w]) => w === f)?.[0]);
    } else if (e.key === "/" && !typing) {
      e.preventDefault(); open("terminal");
    }
  });

  /* ---------- apps ---------- */
  const APPS = {
    about: {
      title: "about.txt", w: 780, h: 590, dx: -120, dy: -10,
      render(body) {
        body.append(h("div", { class: "about" },
          h("div", {}, h("div", { class: "avatar", "aria-hidden": "true" }, "MH", h("small", {}, "max.png"))),
          h("div", {},
            h("h2", {}, M.about[0]),
            M.about.slice(1).map(p => h("p", {}, p)),
            h("dl", { class: "kv" },
              h("dt", {}, "based"), h("dd", {}, M.where),
              h("dt", {}, "studying"), h("dd", {}, M.school),
              h("dt", {}, "next"), h("dd", {}, M.next),
              h("dt", {}, "handle"), h("dd", {}, h("a", { href: M.github, target: "_blank", rel: "noopener" }, "@" + M.handle))),
            h("div", { class: "chips" }, M.interests.map((t, i) => h("span", { class: "chip" + (i < 2 ? " hot" : "") }, t))))));
      },
    },

    projects: {
      title: "~/projects", w: 920, h: 580, dx: 40, dy: 10,
      render(body, win, arg) {
        const KINDS = [["system", "systems"], ["research", "research"], ["product", "products"], ["tooling", "tooling"]];
        const side = h("nav", { class: "finder-side", "aria-label": "Projects" });
        const main = h("article", { class: "finder-main", "aria-live": "polite" });
        for (const [k, label] of KINDS) {
          side.append(h("h4", {}, label));
          for (const p of M.projects.filter(p => p.kind === k))
            side.append(h("button", { "data-p": p.id, onclick: () => show(p.id) }, h("span", { class: "k k-" + p.kind }), p.name));
        }
        const show = id => {
          const p = M.projects.find(p => p.id === id || p.name === id) || M.projects[0];
          $$("button", side).forEach(b => b.classList.toggle("on", b.dataset.p === p.id));
          $(`button[data-p="${p.id}"]`, side)?.scrollIntoView({ block: "nearest", inline: "center" });
          main.replaceChildren(
            h("div", { class: "p-kind" }, h("span", { class: "k k-" + p.kind, style: "width:8px;height:8px;border-radius:2px;display:inline-block" }), p.kind, h("span", { class: "d" }, "· " + p.year)),
            h("h3", { class: "p-name" }, p.name),
            h("p", { class: "p-line" }, p.line),
            h("ul", { class: "p-body" }, p.body.map(b => h("li", {}, b))),
            h("div", { class: "p-foot" },
              p.stack.map(s => h("span", { class: "chip" }, s)),
              p.url ? h("a", { href: p.url, target: "_blank", rel: "noopener" }, "view source ↗") : h("span", { class: "p-status", style: "margin-left:auto" }, p.status)));
          main.scrollTop = 0;
        };
        body.append(h("div", { class: "finder" }, side, main));
        win._show = show;
        show(arg || M.projects[0].id);
      },
      update(win, arg) { if (arg) win._show(arg); },
    },

    skills: {
      title: "Activity Monitor — skills.sys", w: 820, h: 520, dx: 80, dy: 30,
      render(body) {
        const max = Math.max(...M.skills.map(s => s[2].length));
        const projectish = name => M.projects.some(p => p.name === name);
        const rows = M.skills.map(([cmd, area, ev], i) =>
          h("tr", {},
            h("td", { class: "pid" }, 1000 + i * 37),
            h("td", { class: "cmd" }, cmd),
            h("td", { class: "area" }, area),
            h("td", { class: "load" }, h("span", { class: "cpu" }, h("i", { style: `width:0%`, "data-w": Math.round(ev.length / max * 100) })), ev.length),
            h("td", { class: "ev" }, ev.flatMap((e, j) => [j ? ", " : "", projectish(e) ? h("button", { "data-open": "projects", "data-arg": e }, e) : e]))));
        body.append(h("div", { class: "top" },
          h("div", { class: "top-head" },
            h("span", {}, "processes ", h("b", {}, M.skills.length)),
            h("span", {}, "projects ", h("b", {}, M.projects.length)),
            h("span", {}, "load ", h("b", {}, "curious, 3am peak")),
            h("span", {}, "sort ", h("b", {}, "by proof"))),
          h("table", {},
            h("thead", {}, h("tr", {}, h("th", {}, "PID"), h("th", {}, "PROCESS"), h("th", { class: "area" }, "AREA"), h("th", {}, "LOAD"), h("th", {}, "PROVEN IN"))),
            h("tbody", {}, rows))));
        requestAnimationFrame(() => setTimeout(() => $$(".cpu i", body).forEach(i => i.style.width = i.dataset.w + "%"), 60));
      },
    },

    contact: {
      title: "contact", w: 460, h: 400, dx: 160, dy: 40,
      render(body) {
        body.append(h("div", { class: "contact" },
          h("h2", {}, "say hi."),
          h("p", {}, "Building something weird with agents, world models or shaders? I'm probably interested."),
          h("div", { class: "links" },
            (M.links || [["GitHub", "@" + M.handle, M.github]]).map(([k, v, url]) =>
              h("a", { href: url, target: "_blank", rel: "noopener" }, k, h("span", {}, v + " ↗"))))));
      },
    },

    terminal: {
      title: "max@maxos: ~", w: 640, h: 400, dx: 150, dy: 60,
      render(body, win, arg) { terminal(body, win, arg); },
      update(win, arg) { win._term?.(arg); },
    },
  };

  /* ---------- terminal ---------- */
  function terminal(body, win, script) {
    const out = h("div", { class: "term-out" });
    const input = h("input", { "aria-label": "Terminal input", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const ps = h("span", { class: "ps" });
    const wrap = h("div", { class: "term" }, out, h("div", { class: "term-line" }, ps, input));
    body.append(wrap);
    wrap.addEventListener("click", () => { if (!getSelection().toString()) input.focus(); });

    let cwd = "~";
    const hist = []; let hi = 0;
    const setPs = () => { ps.textContent = `max@maxos:${cwd}$`; };
    setPs();
    const print = (html = "") => { out.insertAdjacentHTML("beforeend", html + "\n"); body.scrollTop = body.scrollHeight; };
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const proj = q => M.projects.find(p => p.id === q || p.name.toLowerCase() === String(q).toLowerCase());
    const FILES = { "about.txt": "about", "now.log": "now", "skills.sys": "skills", "contact": "contact" };

    const CMDS = {
      help: () => print(
        `<span class="c">commands</span>
  whoami        who is this
  ls [dir]      list files      cd projects    go look around
  cat <file>    read a file     open <app|project>
  now           what's on the bench
  skills        top, but for skills
  neofetch      system info
  github        go to the source
  clear         clean slate
<span class="d">tab completes · ↑↓ history · esc closes the window</span>`),
      whoami: () => print(`<span class="c">${esc(M.name)}</span> · ${esc(M.legal)}\n${esc(M.school)} · ${esc(M.where)}\n<span class="d">${esc(M.about[2])}</span>`),
      ls: a => {
        const dir = a[0] || cwd;
        if (dir === "projects" || dir === "~/projects" || (dir === "." && cwd === "~/projects") || (cwd === "~/projects" && !a[0]))
          print(M.projects.map(p => `<span class="${p.kind === "research" ? "v" : "c"}">${esc(p.id)}/</span>`).join("  "));
        else print(`<span class="c">projects/</span>  about.txt  now.log  skills.sys  contact`);
      },
      cd: a => {
        const d = a[0] || "~";
        if (["projects", "~/projects", "./projects"].includes(d) && cwd === "~" || d === "~/projects") cwd = "~/projects";
        else if (d === "~" || d === ".." || d === "/") cwd = "~";
        else if (cwd === "~/projects" && proj(d)) return print(`<span class="d">${esc(d)} is a project, not a dir here. try</span> cat ${esc(d)}`);
        else return print(`<span class="e">cd: no such directory: ${esc(d)}</span>`);
        setPs();
      },
      cat: a => {
        const f = (a[0] || "").replace(/^projects\//, "").replace(/\/$/, "");
        if (!f) return print(`<span class="e">cat: which file?</span> try <span class="c">cat about.txt</span>`);
        if (f === "about.txt") return print(M.about.map(esc).join("\n\n"));
        if (f === "now.log") return CMDS.now();
        if (f === "skills.sys") return CMDS.skills();
        if (f === "contact") return CMDS.github();
        const p = proj(f);
        if (p) return print(`<span class="c">${esc(p.name)}</span> <span class="d">· ${p.kind} · ${p.status}</span>\n${esc(p.line)}\n\n${p.body.map(b => "→ " + esc(b)).join("\n")}\n\n<span class="d">${p.stack.map(esc).join(" · ")}</span>${p.url ? `\n<a href="${p.url}" target="_blank" rel="noopener">${esc(p.url.replace("https://", ""))}</a>` : ""}`);
        print(`<span class="e">cat: ${esc(f)}: no such file</span>`);
      },
      open: a => {
        const t = (a[0] || "").replace(/\/$/, "");
        if (APPS[t]) return open(t), print(`<span class="d">opening ${esc(t)}…</span>`);
        if (FILES[t]) return open(FILES[t] === "now" ? "about" : FILES[t]), print(`<span class="d">opening ${esc(t)}…</span>`);
        const p = proj(t);
        if (p) return open("projects", p.id), print(`<span class="d">opening ${esc(p.name)}…</span>`);
        print(`<span class="e">open: nothing called "${esc(t)}"</span>`);
      },
      now: () => print(M.now.map(([k, v]) => `<span class="d">${k.padEnd(9)}</span>${esc(v)}`).join("\n")),
      skills: () => print(M.skills.map(([c, , ev]) => `<span class="c">${c.padEnd(23)}</span>${"▮".repeat(ev.length).padEnd(5)} <span class="d">${esc(ev.join(", "))}</span>`).join("\n")),
      neofetch: () => print(
`<span class="c">   ▄▄   ▄▄   </span>  <span class="c">max</span>@<span class="c">maxos</span>
<span class="c">   ██▄ ▄██   </span>  ─────────
<span class="c">   ██ ▀ ██   </span>  <span class="d">os</span>       MaxOS 26.12 aarch64
<span class="c">   ██   ██   </span>  <span class="d">host</span>     ${esc(M.school)}
<span class="v">   ▀▀   ▀▀   </span>  <span class="d">shell</span>    curiosity
<span class="v">  ▄▄▄▄▄▄▄▄▄  </span>  <span class="d">wm</span>       bramble
<span class="v">  ▀▀▀▀▀▀▀▀▀  </span>  <span class="d">uptime</span>   since 2024 on github
               <span class="d">projects</span> ${M.projects.length} · <span class="d">langs</span> rust python ts c go
               <span class="d">gpu</span>      glsl, and a lot of patience`),
      github: () => { print(`<a href="${M.github}" target="_blank" rel="noopener">${M.github.replace("https://", "")}</a>`); },
      clear: () => { out.innerHTML = ""; },
      history: () => print(hist.map((c, i) => `${String(i + 1).padStart(4)}  ${esc(c)}`).join("\n")),
      echo: a => print(esc(a.join(" "))),
      date: () => print(new Date().toString()),
      pwd: () => print(cwd.replace("~", "/home/max")),
      sudo: a => print(a.join(" ").includes("hire") ? `<span class="c">[sudo] access granted.</span> opening contact…` : `<span class="e">max is not in the sudoers file. this incident will be reported.</span>`) || (a.join(" ").includes("hire") && open("contact")),
      rm: () => print(`<span class="e">nice try.</span>`),
      vim: () => print(`<span class="d">you're stuck now. kidding:</span> :q`),
      exit: () => closeWin("terminal"),
    };
    CMDS.projects = () => CMDS.ls(["projects"]);
    CMDS.about = () => CMDS.cat(["about.txt"]);
    CMDS.contact = () => { open("contact"); };
    CMDS.hire = () => CMDS.sudo(["hire-me"]);

    const run = line => {
      print(`<span class="c">max@maxos:${cwd}$</span> ${esc(line)}`);
      const [cmd, ...args] = line.trim().split(/\s+/);
      if (!cmd) return;
      hist.push(line); hi = hist.length;
      const fn = CMDS[cmd.toLowerCase()];
      if (fn) fn(args); else print(`<span class="e">${esc(cmd)}: command not found.</span> <span class="d">try</span> help`);
    };

    const completions = () => {
      const v = input.value, parts = v.split(/\s+/);
      const pool = parts.length <= 1 ? Object.keys(CMDS)
        : ["projects", "about.txt", "now.log", "skills.sys", "contact", ...Object.keys(APPS), ...M.projects.map(p => p.id)];
      return pool.filter(c => c.startsWith(parts[parts.length - 1]));
    };
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { const l = input.value; input.value = ""; run(l); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) input.value = hist[--hi]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault();
        const c = [...new Set(completions())];
        if (c.length === 1) { const parts = input.value.split(/\s+/); parts[parts.length - 1] = c[0]; input.value = parts.join(" ") + " "; }
        else if (c.length > 1) print(`<span class="d">${c.join("  ")}</span>`);
      } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); CMDS.clear(); }
    });

    const typeRun = async cmds => {
      for (const c of cmds) {
        for (let k = 1; k <= c.length; k++) { input.value = c.slice(0, k); await wait(45 + Math.random() * 40); }
        await wait(220); input.value = ""; run(c); await wait(380);
      }
    };
    win._term = s => { if (s === "intro") typeRun(["whoami", "ls"]); if (!phone()) input.focus(); };

    print(`<span class="d">MaxOS terminal · type</span> <span class="c">help</span><span class="d">, or just poke around.</span>\n`);
    if (script === "intro") typeRun(["whoami", "ls"]);
    else if (!phone()) setTimeout(() => input.focus(), 50);
  }

  /* ---------- start ---------- */
  // deep links: #about, #skills, #terminal, #contact, #projects, #<project id>
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return false;
    if (APPS[id]) open(id);
    else if (M.projects.some(p => p.id === id)) open("projects", id);
    else return false;
    return true;
  }
  addEventListener("hashchange", route);

  function afterBoot() {
    roll();
    if (route()) return;
    setTimeout(glitch, 300);
    // On a big screen the terminal introduces him by itself; on a phone the launcher stays clean.
    if (innerWidth >= 1700 && !sessionStorage.getItem("maxos.intro")) {
      sessionStorage.setItem("maxos.intro", "1");
      setTimeout(() => {
        const w = open("terminal", "intro");
        if (w) { w.style.left = (innerWidth - 640 - 130) + "px"; w.style.top = (innerHeight - 400 - 120) + "px"; }
      }, 700);
    }
  }
  runBoot();
})();
