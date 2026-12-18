/* Shared header, footer and form handling. Change the brand in one place. */
window.BRAND = {
  name: "Sabal College Advising",
  descriptor: "Florida college counseling",
  founder: "Bonni Klement",
  email: "hello@sabalcollege.com", // placeholder: domain not yet purchased
  phone: ""
};
/* Where forms send. Leave "" to show a preview confirmation only.
   e.g. a Formspree endpoint "https://formspree.io/f/xxxx" or a Kit form action URL. */
window.FORMS = {
  newsletter: "",
  counselor: "",
  contact: ""
};
{
  const B = window.BRAND;
  const root = document.body.dataset.root || "";
  const page = document.body.dataset.page || "";

  // Sabal (fan) palm mark: Florida's state tree
  const rays = [-70,-47,-23,0,23,47,70].map(a=>{
    const r=a*Math.PI/180, x=20+15*Math.sin(r), y=21-15*Math.cos(r);
    return `<line x1="20" y1="22" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
  }).join("");
  window.LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#17324D"/><g stroke="#CBA86B" stroke-width="2.4" stroke-linecap="round">${rays}</g><path d="M20 22v13" stroke="#2D7C78" stroke-width="3" stroke-linecap="round"/></svg>`;

  const links = [["index.html","Home","home"],["packages.html","Programs","packages"],["approach.html","Our approach","approach"],["team.html","Counselors","team"],["join.html","Join our team","join"]];
  const nav = links.map(([h,t,k])=>`<a href="${root}${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join("");
  const head = document.getElementById("site-head");
  if (head) head.outerHTML = `
  <div class="preview-flag">Preview site: brand, prices and copy are drafts for review. Forms are not connected yet.</div>
  <header class="site-head"><div class="wrap">
    <a class="brand" href="${root}index.html">${window.LOGO}<div><b>${B.name}</b><span>${B.descriptor} · founded by ${B.founder}</span></div></a>
    <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <nav class="nav" id="nav">${nav}<a href="${root}portal/index.html">Log in</a><a class="btn btn-primary" href="${root}contact.html">Book a fit call</a></nav>
  </div></header>`;

  const foot = document.getElementById("site-foot");
  const nl = document.body.hasAttribute("data-no-newsletter") ? "" : `
  <section class="band-teal" style="padding:44px 0"><div class="wrap split" style="gap:28px">
    <div><h2 style="font-size:clamp(24px,3vw,32px);margin:0">Get College Week by Week</h2><p style="color:#e3f0ee;margin:.4em 0 0">One short email each week for parents: what changed, what to do by grade, and the Florida deadlines that matter.</p></div>
    <form data-form="newsletter" data-demo="You're on the list. Watch your inbox for this week's issue." style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
      <label style="flex:1 1 200px;color:#fff;margin:0">Email<input name="email" id="nl-email" type="email" autocomplete="email" required></label>
      <label style="flex:0 1 150px;color:#fff;margin:0">Grad year<select name="grad_year" id="nl-year"><option>2027</option><option>2028</option><option selected>2029</option><option>2030</option><option>2031</option></select></label>
      <button class="btn btn-light" type="submit">Subscribe</button>
      <div class="form-ok" role="status" style="flex-basis:100%"></div>
    </form>
  </div></section>`;
  if (foot) foot.outerHTML = nl + `
  <footer class="site-foot"><div class="wrap">
    <div class="cols">
      <div><a class="brand" href="${root}index.html">${window.LOGO}<div><b>${B.name}</b><span>${B.descriptor}</span></div></a>
        <p style="margin-top:16px;max-width:36ch">A clear plan for what comes next. Small-group college counseling for Florida families, with expert review from our founder.</p></div>
      <div><h4>Families</h4><a href="${root}packages.html">Programs</a><a href="${root}packages.html#senior">Senior Application Program</a><a href="${root}packages.html#review">Signature Review</a><a href="${root}packages.html#membership">Family Membership</a></div>
      <div><h4>Company</h4><a href="${root}approach.html">Our approach</a><a href="${root}team.html">Counselors</a><a href="${root}join.html">Join our team</a><a href="${root}contact.html">Contact</a></div>
      <div><h4>Portal</h4><a href="${root}portal/index.html">Family log in</a><a href="${root}portal/index.html#counselor">Counselor log in</a><a href="${root}join.html#signup">Counselor sign-up</a><a href="${root}portal/partners.html">Partner compensation</a></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} ${B.name}. Independent counseling; not affiliated with any college or school district.</span><span>We never guarantee admission. Students write and submit their own applications.</span></div>
  </div></footer>`;

  document.addEventListener("click", e=>{
    const b = e.target.closest("#menu-btn"); if(!b) return;
    const n = document.getElementById("nav"); const open = n.classList.toggle("open");
    b.setAttribute("aria-expanded", open);
  });

  // Forms: post to window.FORMS[data-form] when set; otherwise preview confirmation.
  document.addEventListener("submit", async e=>{
    const f = e.target.closest("form[data-demo]"); if(!f) return;
    e.preventDefault();
    const ok = f.querySelector(".form-ok"), url = (window.FORMS||{})[f.dataset.form||""];
    let msg = f.dataset.demo;
    if (url) {
      try {
        const r = await fetch(url, {method:"POST", body:new FormData(f), headers:{Accept:"application/json"}});
        if (!r.ok) throw 0;
      } catch { msg = "Sorry, that didn't go through. Please email " + window.BRAND.email + "."; }
    }
    if (ok){ ok.textContent = msg; ok.classList.add("show"); }
    f.reset();
  });
}
