/* A notary stamp comes down onto a document as you scroll, leaves its ink seal, lifts away,
   and then the signature line is signed. */
(() => {
  const desk = document.querySelector("[data-desk]");
  if (!desk) return;
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const set = (k, v) => desk.style.setProperty(k, v.toFixed(3));
  window.HERO = {
    update(p) {
      set("--d", ease((p - 0.04) / 0.38));     // stamp descends
      set("--hit", ease((p - 0.4) / 0.05));    // ink lands
      set("--lift", ease((p - 0.5) / 0.18));   // stamp lifts away
      set("--sig", ease((p - 0.64) / 0.2));    // signature is drawn
      set("--done", ease((p - 0.82) / 0.1));   // caption
    },
  };
  window.HERO.update(0);
})();
