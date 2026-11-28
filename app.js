const $ = (s) => document.querySelector(s);

function list(el, items, cls) {
  el.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    if (cls === "dot") {
      const d = document.createElement("span");
      d.className = "dot";
      li.append(d, document.createTextNode(text));
    } else li.textContent = text;
    el.append(li);
  });
}

function render(lang) {
  const c = COPY[lang];
  document.documentElement.lang = lang === "zh-CN" ? "zh-Hans" : lang === "zh-HK" ? "zh-Hant-HK" : "en";
  localStorage.setItem("renn-lang", lang);
  const set = (id, text) => { const n = document.getElementById(id); if (n) n.textContent = text; };
  ["navSlipper","navFoot","navMat","navAbout","sample","sample2","heroKicker","heroTitle","heroBody","heroCarbon","outKicker","outTitle","softKicker","softTitle","softBody","carbonKicker","carbonTitle","carbonBody","carbonUnit","carbonScale","hotelKicker","hotelTitle","matKicker","matTitle","matNote","aboutKicker","aboutLead","aboutBody","sampleKicker","sampleTitle","sampleBody","gotTitle","gotBody","propertyLabel","emailLabel","elseLabel","optional","footer","submit"].forEach((id) => {
    const map = { sample2: "sample", gotTitle: "gotIt", gotBody: "gotBody", propertyLabel: "property", emailLabel: "email", submit: "sample" };
    set(id, c[map[id] || id]);
  });
  $("#steps").innerHTML = c.steps.map((step, i) => `
    <li class="step">
      ${i < c.steps.length - 1 ? '<span class="step-line" aria-hidden="true"></span>' : ""}
      <span class="step-num">${i + 1}</span>
      <h3>${step.title}</h3>
      <p>${step.detail}</p>
    </li>`).join("");
  $("#cuts").innerHTML = c.cuts.map(([t, d]) => `<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join("");
  $("#specs").innerHTML = c.specs.map(([k, v]) => `<div class="spec"><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#aboutRow").innerHTML = c.pillars.map((item) => `<article class="about-cell"><p class="label">${item.kicker}</p><h3>${item.title}</h3><p>${item.detail}</p></article>`).join("")
    + c.places.map((place) => `<article class="about-cell"><p class="label">${place.name}</p><p class="about-mark">${place.mark}</p></article>`).join("");
  $("#heroImg").alt = c.altHero;
  $("#terryImg").alt = c.altTerry;
  $("#packImg").alt = c.altPack;
}

$("#lang").addEventListener("change", (e) => render(e.target.value));
$("#heroImg").src = IMAGES.hero;
$("#terryImg").src = IMAGES.terry;
$("#packImg").src = IMAGES.pack;

const saved = localStorage.getItem("renn-lang");
if (saved && COPY[saved]) $("#lang").value = saved;
render($("#lang").value);

$("#form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = $("#submit");
  const c = COPY[$("#lang").value];
  btn.disabled = true;
  btn.textContent = c.sending;
  $("#formErr").textContent = "";
  try {
    const res = await fetch("https://formspree.io/f/mwlowzja", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(e.target),
    });
    if (!res.ok) throw new Error("fail");
    $("#form").hidden = true;
    $("#thanks").hidden = false;
  } catch {
    $("#formErr").textContent = $("#lang").value === "zh-HK" ? "未能發送，請再試一次。" : $("#lang").value === "zh-CN" ? "未能发送，请再试一次。" : "The form did not send. Please try again.";
    btn.disabled = false;
    btn.textContent = c.sample;
  }
});
