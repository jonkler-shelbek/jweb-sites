// L'entrée et la sortie : des photos projetées sur un volume simple (mur, auvent, sol, poteaux, salle), et une caméra qui avance dedans.
// Unités : mètres. Origine à hauteur d'œil, sur le mur de la façade, z vers la rue. Les repères sont en pixels de l'image maîtresse.
// tel : images verticales. cadre = place de l'image dans les repères de l'image large (voir DESIGN/images/entree.py), centre = ce que l'écran garde au milieu
window.Entree = (toile, vues, auChangement, tel) => {
  const g = toile.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!g) return null;
  const F = { f: 1440, x: 880, y: 625, z: 12, cadre: tel ? [3.3, -958, 1781, 2690] : [0, 0, 1800, 1012], cx: tel ? 1075 : 900 }, S = { f: 800, x: 600, y: 270, px: .15, z: -.6, cadre: tel ? [0, -215.5, 1166, 1013.7] : [0, 0, 1166, 656], champ: tel ? [197, -215, 958, 798] : [0, 0, 1166, 656], cx: tel ? 558 : 583 }, SOL = -1.62;
  const programme = g.createProgram();
  [[g.VERTEX_SHADER, `#version 300 es
in vec3 p; uniform vec3 oeil; uniform vec4 vue; uniform float glisse; out vec3 m;
void main(){ m=p; vec3 q=p+vec3(glisse,0,0)-oeil; float d=-q.z; gl_Position=vec4(q.x*vue.x+vue.z*d,q.y*vue.y+vue.w*d,d*1.0002-.02,d); }`],
  [g.FRAGMENT_SHADER, `#version 300 es
precision highp float; in vec3 m; out vec4 c;
uniform sampler2D t; uniform vec3 source; uniform vec4 lentille, cadre, pli, champ; uniform float seuil, bas; uniform int genre;
vec4 photo(vec3 q,float d){ return texture(t,(vec2(lentille.y+q.x/d*lentille.x,lentille.z-q.y/d*lentille.x)-cadre.xy)/cadre.zw); }
// joints du carrelage relevés sur les photos : à la hauteur v, x = abscisse d'un joint, y = largeur d'un carreau
vec2 joint(float v){ return vec2(582.5-.289*(v-282.),.4556*(v-282.)); }
void main(){
  if(genre==1){ c=vec4(.055,.066,.08,1); return; }
  if(genre==2){ // vantail : cadre d'aluminium, verre avec un reflet de ciel
    vec2 u=lentille.xy, b=min(m.xy-lentille.xy,lentille.zw-m.xy); float a=1.-smoothstep(.052,.058,min(b.x,b.y)); float r=smoothstep(.0,.9,(m.y-lentille.y)*.35+(m.x-lentille.x)*.25);
    c=mix(vec4(vec3(.62,.72,.85),.05+.10*r),vec4(.055,.066,.08,1),a); c.rgb*=c.a; return; }
  vec3 q=m-source; float d=-q.z;
  c=photo(q,d);
  if(pli.x>0.){ // hors du champ de la photo, la matière continue en miroir ; dans le champ, la photo telle quelle
    bool plat=genre==3; float lo=plat?pli.x:max(pli.x,-m.y*bas), s=min(pli.y-lo,.9), k=mod(lo-d,2.*s), r=d>=lo?d:lo+(k<s?k:2.*s-k); vec3 w=q;
    if(plat&&m.y<0.){ // sol : on compte en carreaux, et on va chercher un carreau entier là où la photo en montre un ; les joints restent droits
      vec2 u=vec2(lentille.y,lentille.z)+vec2(q.x,-q.y)/d*lentille.x, i=joint(u.y); float v=lentille.z-q.y/r*lentille.x; vec2 j=joint(v); float x=j.x+(u.x-i.x)/i.y*j.y;
      // l'ombre peinte au pied du comptoir est remplacée par une ombre calculée, qui suit la paroi
      float h=champ.w>700.?smoothstep(560.,635.,v):0., x0=max(208.-1.64*(v-521.),h*236.), x1=min(730.+.9*(v-521.),h>0.?862.:1166.), f=42.;
      vec2 a=(vec2(x,v)-cadre.xy)/cadre.zw; vec4 ici=texture(t,a); float e=j.y*(ceil(max(0.,(x0+f-x)/j.y))-ceil(max(0.,(x-x1+f)/j.y))); a.x+=e/cadre.z;
      c=mix(ici,texture(t,a),smoothstep(0.,1.,max(x0+f-x,x-x1+f)/f)); float mur=1.29+.032*(5.16-d)-q.x; c.rgb*=mix(.76,1.,smoothstep(0.,.3,mur)); }
    else if(plat) c=photo(w,r);
    else { w.x+=(pli.z+pli.w*min(0.,m.y-seuil))*(d-r); vec2 u=vec2(lentille.y+q.x/d*lentille.x,lentille.z-q.y/d*lentille.x), v=min(u-champ.xy,champ.zw-u);
      c=mix(photo(w,r),c,d>.4?smoothstep(0.,36.,min(v.x,v.y)):0.); } }
  c.rgb*=c.a; }`]].forEach(([type, code]) => { const s = g.createShader(type); g.shaderSource(s, code); g.compileShader(s); if (!g.getShaderParameter(s, g.COMPILE_STATUS)) console.warn(g.getShaderInfoLog(s)); g.attachShader(programme, s); });
  g.linkProgram(programme); if (!g.getProgramParameter(programme, g.LINK_STATUS)) { console.warn(g.getProgramInfoLog(programme)); return null; }
  g.useProgram(programme);
  const U = Object.fromEntries(['oeil', 'vue', 'glisse', 't', 'source', 'lentille', 'cadre', 'pli', 'champ', 'seuil', 'bas', 'genre'].map(n => [n, g.getUniformLocation(programme, n)]));

  // Volumes : chaque quadrilatère a quatre coins, dans l'ordre haut gauche, haut droit, bas gauche, bas droit
  const points = [], objets = [];
  const quad = (o, a, b, c, d) => { objets.push({ ...o, i: points.length / 3 }); points.push(...a, ...b, ...c, ...d); };
  const face = (o, x0, y0, x1, y1, z) => quad(o, [x0, y1, z], [x1, y1, z], [x0, y0, z], [x1, y0, z]);
  const plat = (o, x0, x1, y, z0, z1) => quad(o, [x0, y, z0], [x1, y, z0], [x0, y, z1], [x1, y, z1]);
  const cote = (o, x, y0, y1, z0, z1) => quad(o, [x, y1, z0], [x, y1, z1], [x, y0, z0], [x, y0, z1]);
  const mur = (o, x0, y0, x1, y1, z = 0) => { const k = (F.z - z) / F.f; face(o, (x0 - F.x) * k, (F.y - y1) * k, (x1 - F.x) * k, (F.y - y0) * k, z); };
  const rue = { t: 'facade' }, salle = { t: 'interieur' }, P = 4.31, H = 1.042, m = v => (v - F.x) * F.z / F.f;
  const porte = [m(792), (F.y - 814) / 120, m(1008), (F.y - 556) / 120], [pg, pb, pd, ph] = porte;
  // la salle, en distances au point de prise de vue. L'image n'a pas une perspective parfaite : chaque paroi suit ses lignes de fuite relevées, x = bord + pente(hauteur) × (fond - d)
  // limites = distance à partir de laquelle chaque paroi est dans le champ de l'image large
  const loinS = 5.16, haut = 1.45, gx = -2.52, dx = 1.29, bord = 566 / S.f, LED = -.806, BAS = S.f / 366;
  const gauche = { z: -.03, w: 0, seuil: 0 }, droite = { z: .08, w: .059, seuil: LED }, vP = haut * S.f / (S.y - S.cadre[1]) + .03, vS = -SOL * S.f / (S.cadre[1] + S.cadre[3] - S.y) + .06, vG = 3.75, vD = (dx + .08 * loinS) / (bord + .08) + .12;
  const paroi = (x, { z, w, seuil }, y0, y1, d0, d1, lim) => { const p = (d, y) => [S.px + x + (z + w * Math.min(0, y - seuil)) * (loinS - d), y, S.z - d], n = 10; // surface vrillée : découpée en bandes
    for (let i = 0; i < n; i++) { const a = d0 + (d1 - d0) * i / n, b = d0 + (d1 - d0) * (i + 1) / n; quad({ ...salle, pli: [lim, d0, z, w], seuil }, p(a, y1), p(b, y1), p(a, y0), p(b, y0)); } };
  const fond = S.z - loinS - .02, dos = S.z - 7;
  face(salle, -4, -2, 7, haut + .01, dos); plat({ ...salle, genre: 3, pli: [vP, 7, 0, 0] }, -5, 7, haut, dos, -.1);
  plat({ ...salle, genre: 3, pli: [vS, 5.1, 0, 0] }, -5, 5, SOL, fond, 0); face(salle, S.px + gx, SOL, S.px + dx, -.226, fond);
  paroi(gx, gauche, SOL, haut, 6.3, -.5, vG); paroi(dx, droite, SOL, LED, loinS, -.5, vD); paroi(dx, droite, LED, -.226, loinS, -.5, vD);
  // la rue
  mur(rue, -900, -1500, 2700, 730, -20); plat(rue, -40, -2.96, SOL, -20, 0); plat(rue, 6.2, 40, SOL, -20, 0); plat(rue, -14, 14, SOL, 0, 11.5);
  mur(rue, 517, 205, 1632, 556); mur(rue, 524, 556, 792, 821); mur(rue, 1008, 556, 1632, 821); mur(rue, 1632, 215, 2300, 821);
  plat(rue, -4.2, 9, H, 0, P); plat(rue, -4.2, -2.9, H, -8, 0); mur(rue, 93, 345, 2300, 430.5, P);
  // l'épaisseur de la porte
  const e = -.16, noir = { genre: 1 }; cote(noir, pg, pb, ph, e, 0); cote(noir, pd, pb, ph, e, 0); plat(noir, pg, pd, ph, e, 0); plat(noir, pg, pd, SOL + .012, e, 0);
  // ce qui laisse voir à travers, du plus loin au plus près
  const mi = (pg + pd) / 2, vantail = (x0, x1, s) => face({ genre: 2, boite: [x0, pb, x1, ph], s }, x0, pb, x1, ph, -.08); vantail(pg, mi + .03, -1); vantail(mi - .03, pd, 1);
  let u = 0; [[218, 248, 0], [375, 399, .02], [1222, 1252, 3.17]].forEach(([a, b, z], i) => { if (!i) z = 3.17; mur({ t: 'poteaux', cadre: [a - u, 428, 84, 465] }, a, 428, b, 893, z); u += b - a; });

  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(points), g.STATIC_DRAW);
  const lieu = g.getAttribLocation(programme, 'p'); g.enableVertexAttribArray(lieu); g.vertexAttribPointer(lieu, 3, g.FLOAT, false, 0, 0);
  g.enable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  // Les photos partent vers la carte graphique une par une, avec une image d'écran entre chaque étape : envoyées d'un bloc, elles figeaient le téléphone un quart de seconde
  const fin = g.getExtension('EXT_texture_filter_anisotropic'), textures = {}, souffle = () => new Promise(r => requestAnimationFrame(() => setTimeout(r)));
  // La scène se prépare sans ses photos : celles de la sortie ne partent qu'à l'approche de la fin de page
  const charge = () => { const photos = Object.entries(vues).map(([nom, src]) => [nom, fetch(src).then(r => r.ok ? r.blob() : Promise.reject()).then(b => createImageBitmap(b, { premultiplyAlpha: 'none' }))]); // un fichier se décode à part, une balise image bloquerait la page
  Promise.all(photos.map(p => p[1])).then(async () => {
    for (const [nom, attente] of photos) {
      const v = await attente, t = textures[nom] = g.createTexture(); await souffle();
      g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, v); v.close(); await souffle();
      g.bindTexture(g.TEXTURE_2D, t); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T].forEach(w => g.texParameteri(g.TEXTURE_2D, w, g.MIRRORED_REPEAT)); if (fin) g.texParameterf(g.TEXTURE_2D, fin.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
    api.pret = true; auChangement?.();
  }).catch(() => {}); };

  objets.sort((a, b) => (a.t !== 'facade') - (b.t !== 'facade')); // la façade d'abord : la salle n'est calculée que là où elle se voit
  const mele = (a, b, k) => a + (b - a) * k, doux = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  const api = { pret: false, charge, dessine(q) {
    if (!api.pret || !toile.width) return;
    const L = toile.width, H2 = toile.height, juste = C => Math.max(L / C.cadre[2], H2 / C.cadre[3]), a = juste(F), b = juste(S), decale = (C, e) => { const [x, , l] = C.cadre, d = L / e / 2; return C.x - Math.min(x + l - d, Math.max(x + d, C.cx)); };
    const loin = F.z + 5.8, z = loin * (5.2 / loin) ** q - 5.8, k = doux(.35, 1, q), f = F.f * a * (S.f * b / (F.f * a)) ** k;
    const cx = mele(decale(F, a) * a, decale(S, b) * b, k), cy = mele((F.y - F.cadre[1] - F.cadre[3] / 2) * a, (S.y - S.cadre[1] - S.cadre[3] / 2) * b, k), ouvre = doux(4.6, 1.7, z) * .93;
    g.viewport(0, 0, L, H2); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.uniform3f(U.oeil, mele(0, S.px, doux(12, 3, z)), 0, z); g.uniform4f(U.vue, 2 * f / L, 2 * f / H2, 2 * cx / L, -2 * cy / H2);
    for (const o of objets) {
      const dehors = o.t !== 'interieur', C = dehors ? F : S; g.uniform1i(U.genre, o.genre || 0); g.uniform1f(U.glisse, o.s ? o.s * ouvre : 0);
      if (o.boite) g.uniform4f(U.lentille, ...o.boite); else if (o.t) {
        g.bindTexture(g.TEXTURE_2D, textures[o.t]); g.uniform3f(U.source, dehors ? 0 : S.px, 0, C.z); g.uniform4f(U.lentille, C.f, C.x, C.y, 0);
        g.uniform4f(U.cadre, ...(o.cadre || C.cadre)); g.uniform4f(U.pli, ...(o.pli || [0, 0, 0, 0])); g.uniform1f(U.seuil, o.seuil || 0); g.uniform1f(U.bas, BAS); if (!dehors) g.uniform4f(U.champ, ...S.champ); }
      g.drawArrays(g.TRIANGLE_STRIP, o.i, 4);
    }
  } };
  return api;
};
