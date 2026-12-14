/* Avatares kawaii de ONA THE READER. AV.svg(cfg, mood) devuelve un SVG.
   cfg: {raza, hat, glasses, collar, extra}   mood: calm | happy | serious | star | party | sad | think
   Cada raza está dibujada a partir de los rasgos de una mascota real (colores, orejas, manchas), sin usar fotos. */
window.AV = (function () {
  const BLACK = "#2a2433", TAN = "#d08b4c", WHITE = "#fffdf8", BLUSH = "#f7a9bd", AMBER = "#d98a2b", BROWN = "#6e4320";
  const COLLARS = { lila: "#c7b3f5", menta: "#9fe0c0", amarillo: "#ffd977", celeste: "#9fd0f2", rosa: "#f7b3c8" };

  /* ---------- Razas ---------- */
  const BREEDS = {
    ona:     { name: "Tricolor",      head: BLACK, ear: "semi",   earC: BLACK, earIn: TAN, cheeks: TAN, brows: TAN, blaze: WHITE, muzzle: WHITE, nose: BLACK, body: BLACK, chest: WHITE, paws: WHITE, legs: TAN, eye: AMBER, lid: [BLACK, BLACK] },
    fuego:   { name: "Negro y fuego", head: BLACK, ear: "erect",  earC: BLACK, earIn: TAN, cheeks: TAN, brows: TAN, blaze: null, muzzle: TAN, nose: BLACK, body: BLACK, chest: TAN, paws: TAN, legs: TAN, eye: BROWN, lid: [BLACK, BLACK], tail: true },
    negrita: { name: "Negrita",       head: "#231d2b", ear: "floppy", earC: "#1a1520", earIn: null, cheeks: null, brows: null, blaze: null, stripe: WHITE, muzzle: "#2f2838", nose: "#120e17", body: "#231d2b", chest: "#231d2b", chestStripe: WHITE, paws: "#231d2b", legs: null, eye: "#b8742e", lid: ["#231d2b", "#231d2b"] },
    terrier: { name: "Terrier",       head: WHITE, ear: "fold",   earC: BLACK, earIn: TAN, cheeks: TAN, brows: null, blaze: WHITE, sides: BLACK, muzzle: WHITE, nose: BLACK, body: WHITE, chest: WHITE, paws: WHITE, legs: null, eye: BROWN, lid: [BLACK, BLACK], slim: true },
    algodon: { name: "Algodón",       head: "#f6e7c8", ear: "floppy", earC: "#ead29f", earIn: null, cheeks: null, brows: null, blaze: null, muzzle: "#fffaf0", nose: BLACK, body: "#f6e7c8", chest: "#fffaf0", paws: "#fffaf0", legs: null, eye: BROWN, lid: ["#f6e7c8", "#f6e7c8"], fluffy: true },
    manchas: { name: "Manchitas",     head: WHITE, ear: "floppy", earC: "#7a5136", earIn: null, cheeks: null, brows: null, blaze: null, patch: "#9b8574", cap: "#7a5136", muzzle: WHITE, freckles: "#b9aca2", nose: BLACK, body: WHITE, chest: WHITE, paws: WHITE, legs: null, eye: BROWN, lid: ["#9b8574", WHITE] }
  };

  const HATS = {
    none: "",
    detective: `<g><path d="M48 52 Q100 6 152 52 Z" fill="#c9a27e"/><path d="M48 52 Q100 6 152 52" fill="none" stroke="#a37c58" stroke-width="3"/><path d="M60 40 Q100 22 140 40" stroke="#a37c58" stroke-width="3" fill="none" stroke-dasharray="4 4"/><ellipse cx="100" cy="53" rx="58" ry="8" fill="#b88f6a"/><circle cx="100" cy="17" r="5" fill="#a37c58"/></g>`,
    mago: `<g><path d="M58 50 L100 -18 L142 50 Z" fill="#b9a2f0"/><ellipse cx="100" cy="50" rx="52" ry="9" fill="#a68cea"/><path d="M92 14 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#ffe08a"/><circle cx="118" cy="32" r="3" fill="#ffe08a"/><circle cx="84" cy="36" r="2.5" fill="#fff"/></g>`,
    corona: `<g><path d="M62 50 L66 18 L83 36 L100 10 L117 36 L134 18 L138 50 Z" fill="#ffd977" stroke="#f0bd45" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="38" r="5" fill="#f7a9bd"/><circle cx="78" cy="42" r="3.5" fill="#9fd0f2"/><circle cx="122" cy="42" r="3.5" fill="#9fe0c0"/></g>`,
    boina: `<g><ellipse cx="98" cy="40" rx="52" ry="20" fill="#f4a9b8"/><ellipse cx="100" cy="50" rx="44" ry="7" fill="#e993a6"/><circle cx="96" cy="20" r="5" fill="#e993a6"/></g>`,
    lana: `<g><path d="M50 56 Q50 8 100 8 Q150 8 150 56 Z" fill="#9fe0c0"/><rect x="46" y="48" width="108" height="16" rx="8" fill="#82cfa9"/><path d="M60 48 V30 M75 48 V18 M90 48 V12 M105 48 V12 M120 48 V18 M135 48 V30" stroke="#82cfa9" stroke-width="3"/><circle cx="100" cy="6" r="11" fill="#fff4c2"/></g>`,
    birrete: `<g><path d="M40 34 L100 14 L160 34 L100 54 Z" fill="#3b3550"/><path d="M70 44 L70 60 Q100 72 130 60 L130 44 L100 54 Z" fill="#4a4363"/><path d="M100 34 L150 40 L150 62" stroke="#ffd977" stroke-width="3" fill="none"/><circle cx="150" cy="64" r="5" fill="#ffd977"/></g>`
  };
  const GLASSES = {
    none: "",
    redondos: `<g fill="rgba(255,255,255,.25)" stroke="#6b5fa8" stroke-width="4"><circle cx="77" cy="92" r="17"/><circle cx="123" cy="92" r="17"/><path d="M94 92 Q100 86 106 92" fill="none"/></g>`,
    corazon: `<g fill="rgba(247,169,189,.55)" stroke="#e46f8f" stroke-width="3.5"><path d="M77 108 C55 92 60 74 77 84 C94 74 99 92 77 108Z"/><path d="M123 108 C101 92 106 74 123 84 C140 74 145 92 123 108Z"/><path d="M94 88 Q100 84 106 88" fill="none"/></g>`,
    sol: `<g><rect x="56" y="80" width="40" height="26" rx="12" fill="#3b3550" opacity=".92"/><rect x="104" y="80" width="40" height="26" rx="12" fill="#3b3550" opacity=".92"/><path d="M96 88 H104" stroke="#3b3550" stroke-width="4"/><path d="M64 86 l8 0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`,
    monoculo: `<g><circle cx="123" cy="92" r="16" fill="rgba(255,255,255,.25)" stroke="#d1a245" stroke-width="4"/><path d="M137 100 Q150 130 140 150" stroke="#d1a245" stroke-width="2" fill="none"/></g>`
  };
  const EXTRAS = {
    none: "",
    corbatin: `<g><path d="M100 160 L76 148 L76 172 Z" fill="#f4a9b8"/><path d="M100 160 L124 148 L124 172 Z" fill="#f4a9b8"/><circle cx="100" cy="160" r="6" fill="#e993a6"/><circle cx="84" cy="156" r="2" fill="#fff"/><circle cx="116" cy="164" r="2" fill="#fff"/></g>`,
    panuelo: `<g><path d="M66 152 Q100 160 134 152 L100 192 Z" fill="#9fd0f2"/><circle cx="92" cy="164" r="2.5" fill="#fff"/><circle cx="108" cy="168" r="2.5" fill="#fff"/><circle cx="100" cy="178" r="2.5" fill="#fff"/></g>`,
    flor: `<g transform="translate(150 50)"><circle r="7" cx="0" cy="-9" fill="#f7a9bd"/><circle r="7" cx="9" cy="-2" fill="#f7a9bd"/><circle r="7" cx="5" cy="8" fill="#f7a9bd"/><circle r="7" cx="-6" cy="8" fill="#f7a9bd"/><circle r="7" cx="-9" cy="-2" fill="#f7a9bd"/><circle r="5" fill="#ffd977"/></g>`,
    poleron: `<g><path d="M46 186 Q48 156 70 150 L130 150 Q152 156 154 186 Q154 222 100 226 Q46 222 46 186Z" fill="#f7b8cc"/><path d="M80 152 L120 152 L114 222 L86 222 Z" fill="#2f2838"/><circle cx="100" cy="176" r="3.2" fill="#fff"/><circle cx="100" cy="194" r="3.2" fill="#fff"/><circle cx="100" cy="212" r="3.2" fill="#fff"/><path d="M62 150 Q100 140 138 150 Q132 158 100 158 Q68 158 62 150Z" fill="#f3a3bd"/></g>`,
    bufanda: `<g><path d="M62 146 Q100 160 138 146 L140 162 Q100 176 60 162 Z" fill="#ffd977"/><path d="M118 160 L132 200 L116 202 L108 164 Z" fill="#f7c95a"/><path d="M66 152 L70 160 M80 156 L84 164 M96 158 L98 166 M112 158 L112 166 M128 154 L126 162" stroke="#f0a7bd" stroke-width="3"/></g>`
  };

  function ears(B) {
    const mir = (p) => p.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => (200 - +x) + " " + y);
    let L = "", Li = "";
    if (B.ear === "semi") { L = "M58 62 Q30 20 26 60 Q22 96 44 108 Q54 86 58 62Z"; Li = "M54 66 Q36 38 34 64 Q33 86 45 96 Q52 80 54 66Z"; }
    if (B.ear === "erect") { L = "M44 80 Q34 30 52 4 Q80 24 90 52 Z"; Li = "M52 66 Q48 36 56 20 Q72 34 78 52 Z"; }
    if (B.ear === "floppy") { L = "M58 58 Q28 54 24 96 Q22 134 46 138 Q62 122 64 84 Z"; }
    if (B.ear === "fold") { L = "M50 74 Q42 42 70 40 Q88 50 80 66 Q68 60 60 80 Z"; Li = "M56 66 Q54 50 68 48 Q78 54 74 60 Q66 58 60 70 Z"; }
    const one = (p, c) => p ? `<path d="${p}" fill="${c}"/>` : "";
    return one(L, B.earC) + (B.earIn ? one(Li, B.earIn) : "") + one(L && mir(L), B.earC) + (B.earIn && Li ? one(mir(Li), B.earIn) : "");
  }

  function eyes(m, B) {
    const dark = ["#2a2433", "#231d2b"].includes(B.lid[0]), line = dark ? "#fff1dc" : BLACK;
    if (m === "happy" || m === "party") return `<g stroke="${line}" stroke-width="5" stroke-linecap="round" fill="none"><path d="M66 95 Q77 82 88 95"/><path d="M112 95 Q123 82 134 95"/></g>`;
    if (m === "star") return `<g fill="#ffd977" stroke="#f0bd45" stroke-width="2"><path d="M77 78 l4 9 10 1 -7 7 2 10 -9-5 -9 5 2-10 -7-7 10-1z"/><path d="M123 78 l4 9 10 1 -7 7 2 10 -9-5 -9 5 2-10 -7-7 10-1z"/></g>`;
    const eye = (x) => `<circle cx="${x}" cy="93" r="12" fill="${B.eye}"/><circle cx="${x}" cy="94" r="7.5" fill="${BLACK}"/><circle cx="${x + 4}" cy="89" r="3.6" fill="#fff"/><circle cx="${x - 4}" cy="98" r="1.6" fill="#fff"/>`;
    const ring = B.head === WHITE || B.head === "#f6e7c8" ? `<circle cx="77" cy="93" r="12.5" fill="none" stroke="${BLACK}" stroke-width="1.5" opacity=".35"/><circle cx="123" cy="93" r="12.5" fill="none" stroke="${BLACK}" stroke-width="1.5" opacity=".35"/>` : "";
    let s = eye(77) + eye(123) + ring;
    if (m === "serious") s += `<rect x="62" y="78" width="30" height="10" fill="${B.lid[0]}"/><rect x="108" y="78" width="30" height="10" fill="${B.lid[1]}"/><path d="M63 84 L91 88 M109 88 L137 84" stroke="${line}" stroke-width="5" stroke-linecap="round"/>`;
    if (m === "sad") s += `<path d="M132 104 Q136 114 132 118 Q127 114 132 104Z" fill="#9fd0f2"/>`;
    if (m === "calm") s += `<g class="blink"><rect x="63" y="80" width="28" height="26" fill="${B.lid[0]}"/><rect x="109" y="80" width="28" height="26" fill="${B.lid[1]}"/><path d="M66 94 Q77 100 88 94 M112 94 Q123 100 134 94" stroke="${line}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    return s;
  }
  function mouth(m) {
    if (m === "happy" || m === "party" || m === "star") return `<path d="M86 122 Q100 146 114 122 Z" fill="#7a2f45"/><path d="M92 130 Q100 146 108 130 Q100 136 92 130Z" fill="#f48aa5"/>`;
    if (m === "serious") return `<path d="M90 126 H110" stroke="${BLACK}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (m === "sad") return `<path d="M90 130 Q100 121 110 130" stroke="${BLACK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    if (m === "think") return `<circle cx="104" cy="128" r="4" fill="#7a2f45"/>`;
    return `<path d="M88 121 Q94 128 100 121 Q106 128 112 121" stroke="${BLACK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M96 125 Q100 133 104 125Z" fill="#f48aa5"/>`;
  }

  function face(B) {
    let s = "";
    const outline = B.head === WHITE || B.head === "#f6e7c8" ? `stroke="#d9cfe6" stroke-width="2.5"` : "";
    if (B.fluffy) s += `<g fill="${B.head}" ${outline}>${[[48, 84], [44, 108], [56, 132], [152, 84], [156, 108], [144, 132], [74, 48], [100, 42], [126, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16"/>`).join("")}</g>`;
    s += `<ellipse cx="100" cy="98" rx="${B.slim ? 56 : 60}" ry="55" fill="${B.head}" ${outline}/>`;
    if (B.fluffy) s += `<path d="M86 50 Q92 36 100 48 Q108 34 114 50" fill="${B.head}" stroke="#e6d3ac" stroke-width="2"/>`;
    if (B.sides) s += `<clipPath id="hc"><ellipse cx="100" cy="98" rx="56" ry="55"/></clipPath><g clip-path="url(#hc)"><ellipse cx="58" cy="84" rx="34" ry="44" fill="${B.sides}"/><ellipse cx="142" cy="84" rx="34" ry="44" fill="${B.sides}"/></g>`;
    if (B.cap) s += `<clipPath id="hc2"><ellipse cx="100" cy="98" rx="60" ry="55"/></clipPath><g clip-path="url(#hc2)"><ellipse cx="122" cy="50" rx="30" ry="16" fill="${B.cap}" opacity=".85"/></g>`;
    if (B.patch) s += `<ellipse cx="76" cy="92" rx="24" ry="21" fill="${B.patch}"/>`;
    if (B.cheeks) s += `<ellipse cx="64" cy="114" rx="14" ry="12" fill="${B.cheeks}"/><ellipse cx="136" cy="114" rx="14" ry="12" fill="${B.cheeks}"/>`;
    if (B.blaze) s += `<path d="M93 44 Q100 40 107 44 L111 92 Q100 98 89 92 Z" fill="${B.blaze}"/>`;
    s += `<ellipse cx="100" cy="120" rx="32" ry="24" fill="${B.muzzle}"/>`;
    if (B.stripe) s += `<path d="M98 76 Q100 74 102 76 L104 104 Q100 106 96 104 Z" fill="${B.stripe}" opacity=".9"/>`;
    if (B.freckles) s += `<g fill="${B.freckles}">${[[86, 126], [92, 131], [80, 120], [114, 126], [108, 131], [120, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>`;
    if (B.brows) s += `<ellipse cx="79" cy="74" rx="7" ry="5" fill="${B.brows}"/><ellipse cx="121" cy="74" rx="7" ry="5" fill="${B.brows}"/>`;
    return s;
  }

  function svg(cfg, mood, extraClass) {
    cfg = cfg || {}; mood = mood || "calm";
    const B = BREEDS[cfg.raza] || BREEDS.ona;
    const col = COLLARS[cfg.collar] || COLLARS.lila;
    const tilt = mood === "think" ? "rotate(-8 100 100)" : "";
    const earDrop = mood === "serious" || mood === "sad" ? 10 : 0;
    const confetti = mood === "party" ? `<g class="conf"><rect x="20" y="20" width="8" height="8" fill="#ffd977" transform="rotate(20 24 24)"/><rect x="170" y="30" width="8" height="8" fill="#9fe0c0" transform="rotate(-20 174 34)"/><circle cx="34" cy="70" r="4" fill="#f7a9bd"/><circle cx="172" cy="80" r="4" fill="#9fd0f2"/><rect x="160" y="8" width="6" height="10" fill="#c7b3f5"/><rect x="30" y="2" width="6" height="10" fill="#9fd0f2"/></g>` : "";
    const sparkle = mood === "star" ? `<g fill="#ffd977"><path d="M24 40 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z"/><path d="M172 46 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z"/></g>` : "";
    const light = B.body === WHITE || B.body === "#f6e7c8" ? `stroke="#d9cfe6" stroke-width="2.5"` : "";
    const tail = B.tail ? `<path d="M150 200 Q190 196 186 160 Q182 150 176 162 Q174 184 150 186Z" fill="${B.body}"/><path d="M184 162 Q182 152 177 160" stroke="${TAN}" stroke-width="4" fill="none" stroke-linecap="round"/>` : "";
    const fluffBody = B.fluffy ? `<g fill="${B.body}" ${light}>${[[48, 186], [52, 210], [148, 186], [146, 210]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14"/>`).join("")}</g>` : "";
    return `<svg class="av ${mood} ${extraClass || ""}" viewBox="0 0 200 230" role="img" aria-label="Avatar">
${confetti}${sparkle}
<g class="bod">${tail}${fluffBody}
<ellipse cx="100" cy="192" rx="${B.slim ? 52 : 58}" ry="40" fill="${B.body}" ${light}/>
<ellipse cx="100" cy="200" rx="33" ry="30" fill="${B.chest}"/>
${B.chestStripe ? `<path d="M97 172 Q100 168 103 172 L102 206 Q100 208 98 206 Z" fill="${B.chestStripe}"/>` : ""}
<ellipse cx="70" cy="222" rx="14" ry="9" fill="${B.paws}" ${light}/><ellipse cx="130" cy="222" rx="14" ry="9" fill="${B.paws}" ${light}/>
${B.legs ? `<ellipse cx="62" cy="204" rx="9" ry="14" fill="${B.legs}"/><ellipse cx="138" cy="204" rx="9" ry="14" fill="${B.legs}"/>` : ""}
</g>
${cfg.extra === "poleron" ? EXTRAS.poleron : ""}
<g class="head" transform="${tilt}">
<g transform="translate(0 ${earDrop / 2})">${ears(B)}</g>
${face(B)}
${eyes(mood, B)}
<ellipse cx="70" cy="122" rx="9" ry="6" fill="${BLUSH}" opacity=".75"/><ellipse cx="130" cy="122" rx="9" ry="6" fill="${BLUSH}" opacity=".75"/>
<path d="M88 106 Q100 100 112 106 Q110 117 100 119 Q90 117 88 106Z" fill="${B.nose}"/>
<ellipse cx="95" cy="107" rx="4" ry="2" fill="#fff" opacity=".6"/>
${mouth(mood)}
${GLASSES[cfg.glasses] || ""}
${HATS[cfg.hat] || ""}
${cfg.extra === "flor" ? EXTRAS.flor : ""}
</g>
<rect x="64" y="146" width="72" height="12" rx="6" fill="${col}"/>
<path d="M100 172 C86 162 90 152 100 158 C110 152 114 162 100 172Z" fill="#f7a9bd" stroke="#e993a6" stroke-width="2"/>
${cfg.extra === "corbatin" ? EXTRAS.corbatin : cfg.extra === "panuelo" ? EXTRAS.panuelo : cfg.extra === "bufanda" ? EXTRAS.bufanda : ""}
</svg>`;
  }
  return {
    svg,
    OPTS: {
      raza: Object.entries(BREEDS).map(([k, v]) => [k, v.name]),
      hat: [["none", "Sin sombrero"], ["detective", "Detective"], ["mago", "Mago"], ["corona", "Corona"], ["boina", "Boina"], ["lana", "Gorro de lana"], ["birrete", "Birrete"]],
      glasses: [["none", "Sin lentes"], ["redondos", "Redondos"], ["corazon", "Corazón"], ["sol", "De sol"], ["monoculo", "Monóculo"]],
      collar: [["lila", "Lila"], ["menta", "Menta"], ["amarillo", "Amarillo"], ["celeste", "Celeste"], ["rosa", "Rosa"]],
      extra: [["none", "Nada"], ["corbatin", "Corbatín"], ["panuelo", "Pañuelo"], ["flor", "Flor"], ["poleron", "Polerón"], ["bufanda", "Bufanda"]]
    }
  };
})();
