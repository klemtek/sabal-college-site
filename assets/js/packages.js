/* Program data: one source for the home page and programs page. */
window.TIERS = [
  { key:"fasttrack", name:"Florida Fast Track", tag:"Florida public universities", price:795, unit:"per student",
    who:"Rising seniors applying to Florida public universities", meta:["Group of 20","4 weeks","Live online"],
    items:["Four 90-minute live workshops","SSAR, residency and Florida application walkthrough","Bright Futures and honors college checklist","Personal statement workshop with coach feedback","Applications done before Oct 15","Family Membership included"] },
  { key:"junior", name:"Junior Planning Program", tag:"Grades 10 and 11", price:995, unit:"per student, per school year",
    who:"Families who want to be ready before senior year starts", meta:["Group of 25","Sept to May","Monthly live sessions"],
    items:["Nine monthly live group sessions","Course, testing and activities plan","College research and first college list","Summer plan and essay brainstorm","Parent briefing each term","Family Membership included"] },
  { key:"senior", name:"Senior Application Program", tag:"Our flagship", price:2950, unit:"or 3 payments of $984", feature:true,
    who:"Rising seniors applying in and beyond Florida", meta:["Group of 16","12 weeks","Essay pods of 4"],
    items:["Twelve weekly live workshops","Weekly essay pod with your Sabal coach","Personal statement plus supplements, coach feedback","College list built with fit and cost","Activities list and application check","Florida publics, SSAR and Bright Futures","Family Membership included"] },
  { key:"review", name:"Signature Review", tag:"Led by Bonni · 50 a year", price:3500, unit:"one complete application review",
    who:"Seniors who want an expert's eyes on everything before they submit", meta:["1:1 with Bonni","Two review rounds","Written report"],
    items:["Full application audit: list, plan and timing","Personal statement and up to 6 supplements","Activities list and honors review","Two 60-minute strategy calls","Written report with prioritized fixes","Add to the Senior Program for $3,000"] }
];
window.ADDONS = [
  ["Essay Review","$750","One essay set, two rounds of feedback from a senior Sabal coach"],
  ["Signature Review with the Senior Program","$3,000","Save $500 when you add Bonni's review to the Senior Application Program"],
  ["Athletic recruiting workshop","$295","Two-session group workshop: timeline, outreach and coach emails"],
  ["Deferral or waitlist letter review","$350","Letter of continued interest feedback and next-step plan"]
];
window.fmt = n => "$" + n.toLocaleString("en-US");
window.renderTiers = (full) => window.TIERS.map(t => `
  <article class="tier${t.feature?" feature":""}" id="${t.key}">
    <div class="tag">${t.tag}</div>
    <h3>${t.name}</h3>
    <div class="who">${t.who}</div>
    <div class="amt">${window.fmt(t.price)}</div><small class="small" style="${t.feature?'color:#c9d3de':''}">${t.unit}</small>
    <div class="meta">${t.meta.map(m=>`<span>${m}</span>`).join("")}</div>
    <ul class="ticks">${(full?t.items:t.items.slice(0,4)).map(i=>`<li>${i}</li>`).join("")}</ul>
    <a class="btn ${t.feature?"btn-light":"btn-primary"}" href="contact.html#${t.key}">${t.key==="review"?"Request a review":"Save a seat"}</a>
  </article>`).join("");
