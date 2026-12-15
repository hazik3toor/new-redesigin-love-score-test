(function () {
  "use strict";
  var form = document.getElementById("lc-form");
  if (!form) return;
  var FR = document.documentElement.lang === "fr";
  var err = document.getElementById("lc-err"), res = document.getElementById("lc-res");
  var rows = FR ? [["comm", "Communication"], ["respect", "Respect"], ["values", "Valeurs"], ["responsibility", "Responsabilité"], ["kindness", "Bienveillance"]] : [["comm", "Communication"], ["respect", "Respect"], ["values", "Shared values"], ["responsibility", "Responsibility"], ["kindness", "Kindness"]];
  var list = document.getElementById("lc-bars");
  rows.forEach(function (r) {
    var li = document.createElement("li");
    li.innerHTML = '<span></span><div class="bar"><i></i></div><b></b>';
    li.firstChild.textContent = r[1];
    li.setAttribute("data-k", r[0]);
    list.appendChild(li);
  });
  function pct(v) { return Math.round((v / 3) * 100); }
  function message(p) {
    if (FR) {
      if (p >= 85) return "Une base de réflexion très solide";
      if (p >= 72) return "Une bonne base, avec quelques points à renforcer";
      if (p >= 60) return "Une base équilibrée : la communication reste essentielle";
      return "Des points importants méritent une conversation calme";
    }
    if (p >= 85) return "A very strong reflection base";
    if (p >= 72) return "A good base with a few areas to strengthen";
    if (p >= 60) return "A balanced base: communication still matters most";
    return "Important areas deserve a calm conversation";
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var vals = ["q1", "q2", "q3", "q4", "q5", "q6"].map(function (n) { return form[n] ? form[n].value : ""; });
    if (vals.some(function (v) { return v === ""; })) {
      err.textContent = FR ? "Veuillez répondre à toutes les questions." : "Please answer all questions.";
      res.hidden = true;
      return;
    }
    err.textContent = "";
    var q = vals.map(Number);
    var r = {
      comm: pct((q[0] + q[2]) / 2),
      respect: pct(q[1]),
      values: pct(q[3]),
      responsibility: pct(q[4]),
      kindness: pct(q[5])
    };
    r.overall = Math.round((r.comm + r.respect + r.values + r.responsibility + r.kindness) / 5);
    document.getElementById("lc-who").textContent = FR ? "Votre réflexion de compatibilité" : "Your compatibility reflection";
    document.getElementById("lc-signs").textContent = FR ? "Basée sur vos réponses : communication, respect, valeurs, responsabilité et bienveillance." : "Based on your answers: communication, respect, shared values, responsibility and kindness.";
    var big = document.getElementById("lc-big");
    big.style.setProperty("--p", r.overall);
    big.firstElementChild.textContent = r.overall + "%";
    document.getElementById("lc-msg").textContent = message(r.overall);
    res.hidden = false;
    Array.prototype.forEach.call(list.children, function (li) {
      var v = r[li.getAttribute("data-k")];
      li.querySelector("b").textContent = v + "%";
      var bar = li.querySelector("i");
      bar.style.transform = "scaleX(0)";
      requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.transform = "scaleX(" + (v / 100) + ")"; }); });
    });
    res.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("lc-again").addEventListener("click", function () {
    form.reset(); res.hidden = true; err.textContent = ""; if (form.q1) form.q1.focus();
  });
})();
