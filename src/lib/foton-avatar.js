// ORBI FOTON BABY · avatar animado para el asistente de una página web. © 2026 ORBI Ecosystem SpA · personaje creado por Victor Marcel León Pacheco.
// Necesita three (npm i three). Uso:
//   const foton = new FotonAvatar(elemento, { modelo: '/avatar/orbi-foton-baby.glb' }); await foton.listo;
//   foton.saludar(); foton.escuchar(); foton.pensar(); foton.idea(); foton.hablar(); foton.reposo(); foton.triste(); foton.noEntiendo(); foton.celebrar(); foton.destruir();
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const BUCLES = new Set(['Reposo', 'Mira_lados', 'Escucha', 'Piensa', 'Habla', 'Corre']);
export class FotonAvatar {
  constructor(caja, { modelo = '/avatar/orbi-foton-baby.glb', encuadre = 1, sigueCursor = true } = {}) {
    this.caja = caja; this.destruido = false; this.base = 'Reposo'; this.act = null; this.t = 0; this.sig = 9; this.mira = { x: 0, y: 0, tx: 0, ty: 0 }; this.visible = true; this.calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15; r.domElement.style.cssText = 'display:block;width:100%;height:100%'; caja.append(r.domElement);
    this.esc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(25, 1, 0.1, 20); this.cam.position.set(0, 0.66, 3.35 / encuadre); this.cam.lookAt(0, 0.57, 0); this.luces();
    this.ro = new ResizeObserver(() => this.mide()); this.ro.observe(caja); this.mide();
    this.io = new IntersectionObserver(L => { this.visible = L[L.length - 1].isIntersecting; }); this.io.observe(caja);
    if (sigueCursor && !this.calma) addEventListener('pointermove', this.cursor = e => { const b = caja.getBoundingClientRect(); this.mira.tx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (innerWidth * 0.5))); this.mira.ty = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / (innerHeight * 0.6))); }, { passive: true });
    const L = new GLTFLoader(); L.setMeshoptDecoder(MeshoptDecoder);
    this.listo = (modelo instanceof ArrayBuffer ? L.parseAsync(modelo, '') : L.loadAsync(modelo)).then(g => {
      if (this.destruido) { this.libera(g.scene); return this; } this.giro = new THREE.Group(); this.giro.add(g.scene); this.esc.add(this.giro); g.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
      this.mez = new THREE.AnimationMixer(g.scene); this.clips = Object.fromEntries(g.animations.map(a => [a.name, this.mez.clipAction(a)]));
      for (const [n, a] of Object.entries(this.clips)) if (!BUCLES.has(n)) { a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; }
      this.mez.addEventListener('finished', e => { if (e.action !== this.act) return; if (this.act === this.clips.KO) return; const f = this.alTerminar; this.alTerminar = null; this.pone(this.base); if (f) f(); });
      this.pone('Reposo', 0); this.mez.update(0); r.render(this.esc, this.cam); let ant = performance.now(); r.setAnimationLoop(ya => { const dt = Math.min(0.05, (ya - ant) / 1000); ant = ya; if (this.visible && !document.hidden && !this.calma) this.paso(dt); }); return this; });
  }
  luces() { // estudio: panel grande arriba y dos a los lados, para que el metal brille
    const s = new THREE.Scene(); s.background = new THREE.Color(0x2b3a55); for (const [p, k, q] of [[[0, 4, 2], 10, [4, 0.2, 3]], [[-4, 1, 2], 8, [0.2, 3, 3]], [[4, 1, 1], 4, [0.2, 3, 3]], [[0, 0, 4], 0.7, [5, 3, 0.2]]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(...q), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k) })); m.position.set(...p); s.add(m); }
    const g = new THREE.PMREMGenerator(this.r); this.entorno = g.fromScene(s, 0.03); this.esc.environment = this.entorno.texture; g.dispose(); this.libera(s); const d = new THREE.DirectionalLight(0xffffff, 1.8); d.position.set(-1, 2, 3); this.esc.add(d);
  }
  mide() { const w = this.caja.clientWidth || 1, h = this.caja.clientHeight || 1; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 2 * Math.atan(Math.tan(12.5 * Math.PI / 180) * h / w) * 180 / Math.PI : 25; this.cam.updateProjectionMatrix(); if (this.calma && this.giro) this.r.render(this.esc, this.cam); }
  pone(n, mezcla = 0.28) { if (this.destruido) return; if(this.calma) n='Reposo'; const a = this.clips && this.clips[n]; if (!a || (a === this.act && BUCLES.has(n))) return; const v = this.act; this.act = a; this.caja.dataset.animation = n; a.reset().setEffectiveWeight(1).play(); if (v && v !== a) { if (mezcla) v.crossFadeTo(a, mezcla, false); else v.stop(); } this.t = 0; }
  bucle(n) { const f=this.alTerminar; this.alTerminar=null; if(f)f(); this.base = n; this.pone(n); }                       // estado que se queda
  gesto(n, luego) { if(this.destruido||this.calma||!this.clips?.[n]) return Promise.resolve(); const f=this.alTerminar; this.alTerminar=null; if(f)f(); return new Promise(ok => { if (luego) this.base = luego; this.alTerminar = ok; this.pone(n); }); } // gesto único: al terminar vuelve al estado
  reposo() { this.bucle('Reposo'); } escuchar() { this.bucle('Escucha'); } pensar() { this.bucle('Piensa'); } hablar() { this.bucle('Habla'); }
  saludar() { return this.gesto('Saludo', 'Reposo'); } idea(luego = 'Habla') { return this.gesto('Idea', luego); } celebrar() { return this.gesto('Celebra', 'Reposo'); } feliz() { return this.gesto('Feliz', 'Reposo'); }
  triste() { return this.gesto('Triste', 'Reposo'); } noEntiendo() { return this.gesto('No_entiendo', 'Reposo'); } guino() { return this.gesto('Guino'); } si() { return this.gesto('Si'); } no() { return this.gesto('No'); }
  paso(dt) { this.t += dt; if (this.base === 'Reposo' && this.act === this.clips.Reposo && this.t > this.sig && !this.calma) { this.sig = 9 + Math.random() * 8; this.gesto(['Guino', 'Feliz', 'Guino'][Math.random() * 3 | 0]); }
    const m = this.mira, q = 1 - Math.exp(-dt * 5), k = this.base === 'Piensa' ? 0.2 : 1; m.x += (m.tx * k - m.x) * q; m.y += (m.ty * k - m.y) * q; this.giro.rotation.set(m.y * 0.16, m.x * 0.42, 0); this.mez.update(dt); this.r.render(this.esc, this.cam); }
  libera(scene) { const textures=new Set(), materials=new Set(), geometries=new Set(); scene.traverse(o=>{if(o.isMesh){geometries.add(o.geometry);for(const m of (Array.isArray(o.material)?o.material:[o.material])){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}}});for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const t of textures)t.dispose(); }
  destruir() { if(this.destruido)return; this.destruido=true; const f=this.alTerminar; this.alTerminar=null; if(f)f(); this.r.setAnimationLoop(null); this.ro.disconnect(); this.io.disconnect(); if (this.cursor) removeEventListener('pointermove', this.cursor); this.mez?.stopAllAction(); if(this.giro)this.mez?.uncacheRoot(this.giro.children[0]); this.libera(this.esc); this.entorno?.dispose(); this.r.dispose(); this.r.domElement.remove(); delete this.caja.dataset.animation; }
}
