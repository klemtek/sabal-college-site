/* Preview-only portal logic. In production, replace login/session with real
   authentication (see README.md and backend/schema.sql). Sample data only. */
window.PORTAL = (() => {
  const USERS = {
    "parent@demo.sabal":    { role:"family",    name:"Maria Martinez", student:"Ava Martinez" },
    "bonni@demo.sabal":     { role:"counselor", name:"Bonni Klement", founder:true },
    "counselor@demo.sabal": { role:"counselor", name:"Alex Rivera" }
  };
  const KEY = "sabal-portal-user";
  const store = {
    get(){ try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } },
    set(v){ try { sessionStorage.setItem(KEY, JSON.stringify(v)); } catch {} },
    clear(){ try { sessionStorage.removeItem(KEY); } catch {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function login(email, role){
    const u = USERS[email]; if (!u || u.role !== role) return null;
    const user = { email, ...u }; store.set(user); return user;
  }
  function require(role){
    const u = store.get();
    if (!u || u.role !== role){ location.replace("index.html" + (role==="counselor" ? "#counselor" : "")); return null; }
    return u;
  }
  function shell(user, links){
    const side = document.getElementById("side");
    side.innerHTML = `
      <a class="brand" href="../index.html">${window.LOGO}<div><b>Sabal</b><span>${user.role==="family"?"Family portal":"Counselor portal"}</span></div></a>
      ${links.map(([id,t])=>`<a href="#${id}" data-v="${id}">${t}</a>`).join("")}
      <div class="who">${esc(user.name)}<br><button id="logout">Log out</button></div>`;
    document.getElementById("logout").onclick = () => { store.clear(); location.href = "index.html"; };
    const show = () => {
      const id = (location.hash || "#" + links[0][0]).slice(1);
      const ok = links.some(l => l[0] === id) ? id : links[0][0];
      document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === ok));
      side.querySelectorAll("a[data-v]").forEach(a => a.toggleAttribute("aria-current", a.dataset.v === ok));
    };
    addEventListener("hashchange", show); show();
  }
  return { login, require, shell, esc };
})();
