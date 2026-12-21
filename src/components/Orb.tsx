"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { clamp, ease } from "@/lib/anim";

/* ---------- Shaders ---------- */

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vert = /* glsl */ `
uniform float uTime; uniform float uMorph; uniform float uVel;
varying vec3 vN; varying vec3 vView; varying float vD;
${noise}
vec3 displace(vec3 p){
  float t=uTime*0.22;
  float f=mix(0.85,1.7,uMorph);
  float a=mix(0.26,0.42,clamp(uMorph,0.0,1.0))+uVel*0.16;
  float n=snoise(p*f+vec3(t,t*0.7,-t*0.5));
  float n2=snoise(p*f*2.4-vec3(t*1.4))*0.3*(0.4+uMorph);
  vec3 q=normalize(p)*(1.0+(n+n2)*a);
  float ang=uMorph*1.6*q.y;
  float c=cos(ang), s=sin(ang);
  q.xz=mat2(c,-s,s,c)*q.xz;
  return q;
}
void main(){
  vec3 p=position;
  vec3 n=normalize(p);
  vec3 tg=normalize(abs(n.y)>0.99?cross(n,vec3(1.0,0.0,0.0)):cross(n,vec3(0.0,1.0,0.0)));
  vec3 bt=normalize(cross(n,tg));
  float e=0.012;
  vec3 p0=displace(p);
  vec3 p1=displace(p+tg*e);
  vec3 p2=displace(p+bt*e);
  vec3 dn=normalize(cross(p1-p0,p2-p0));
  if(dot(dn,p0)<0.0) dn=-dn;
  vD=length(p0)-1.0;
  vec4 mv=modelViewMatrix*vec4(p0,1.0);
  vView=-mv.xyz;
  vN=normalize(normalMatrix*dn);
  gl_Position=projectionMatrix*mv;
}`;

const frag = /* glsl */ `
uniform float uTime; uniform float uMorph; uniform float uHue; uniform float uFade;
varying vec3 vN; varying vec3 vView; varying float vD;
vec3 grad(float t){
  t=fract(t);
  vec3 c0=vec3(0.0,0.49,0.94); vec3 c1=vec3(0.0,0.87,0.85); vec3 c2=vec3(0.47,0.16,0.79);
  vec3 c3=vec3(1.0,0.0,0.5); vec3 c4=vec3(1.0,0.3,0.3); vec3 c5=vec3(0.98,0.8,0.16);
  float s=t*6.0; float k=fract(s);
  if(s<1.0) return mix(c0,c1,k);
  if(s<2.0) return mix(c1,c2,k);
  if(s<3.0) return mix(c2,c3,k);
  if(s<4.0) return mix(c3,c4,k);
  if(s<5.0) return mix(c4,c5,k);
  return mix(c5,c0,k);
}
void main(){
  vec3 n=normalize(vN); vec3 v=normalize(vView);
  float ndv=max(dot(n,v),0.0);
  float fres=pow(1.0-ndv,2.4);
  float t=vD*0.9+n.y*0.18+n.x*0.12+uTime*0.035+uMorph*0.35+uHue;
  vec3 iri=grad(t);
  vec3 l1=normalize(vec3(0.5,0.9,0.6)); vec3 l2=normalize(vec3(-0.8,-0.3,0.4));
  float d1=max(dot(n,l1),0.0); float d2=max(dot(n,l2),0.0);
  float sp=pow(max(dot(reflect(-l1,n),v),0.0),60.0);
  vec3 col=vec3(0.012,0.012,0.02);
  col+=iri*(0.10+0.22*d1)*(0.6+0.4*uMorph);
  col+=grad(t+0.3)*d2*0.12;
  col+=fres*grad(t+0.15)*1.25;
  col+=sp*vec3(1.0)*0.9;
  col=pow(col,vec3(0.92));
  gl_FragColor=vec4(col*uFade,1.0);
}`;

const pVert = /* glsl */ `
uniform float uTime; uniform float uPx;
attribute float aSeed;
varying float vA;
void main(){
  vec3 p=position;
  float a=uTime*0.03*(0.5+aSeed);
  float c=cos(a), s=sin(a);
  p.xz=mat2(c,-s,s,c)*p.xz;
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=uPx*(1.0+aSeed*1.6)/(-mv.z);
  vA=0.25+0.55*aSeed;
}`;

const pFrag = /* glsl */ `
varying float vA;
void main(){
  vec2 c=gl_PointCoord-0.5;
  float d=length(c);
  if(d>0.5) discard;
  float a=smoothstep(0.5,0.0,d)*vA;
  gl_FragColor=vec4(vec3(0.92,0.95,1.0),a);
}`;

/* ---------- Chorégraphie ---------- */

type State = { x: number; y: number; s: number; m: number; f: number; h: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixState = (a: State, b: State, t: number): State => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  s: mix(a.s, b.s, t),
  m: mix(a.m, b.m, t),
  f: mix(a.f, b.f, t),
  h: mix(a.h, b.h, t),
});

/** data-orb="x,y,taille,forme,lumière,teinte" ; x et y de -1 à 1 (bords de l'écran). */
const cache = new WeakMap<Element, State>();
function readState(el: Element, wide: boolean): State {
  let st = cache.get(el);
  if (!st) {
    const [x = 0.6, y = 0, s = 0.6, m = 0.3, f = 0.75, h = 0] = (el.getAttribute("data-orb") || "").split(",").map(Number);
    st = { x, y, s, m, f, h };
    cache.set(el, st);
  }
  if (wide) return st;
  // Sur téléphone : la boule reste au centre de l'écran, monte ou descend, et s'efface derrière le texte.
  return { x: 0, y: st.x >= 0 ? 0.38 : -0.38, s: st.s * 1.05, m: st.m, f: Math.min(st.f, 0.3), h: st.h };
}

/** fit : position et taille de départ sur téléphone, calées sur l'espace libre au-dessus du titre. */
function heroState(p: number, wide: boolean, fit: { y: number; s: number } | null = null): State {
  const e = ease(clamp(p));
  const bump = Math.sin(Math.PI * clamp(p)) * 0.2 + clamp(p) * 0.05;
  if (wide) return { x: 0.42 * (1 - e), y: 0, s: 1 + bump, m: p, f: 1, h: 0 };
  // Téléphone : au départ, entière entre la barre du haut et le titre, puis elle grandit au centre.
  const y0 = fit ? fit.y : 0.6;
  const s0 = fit ? fit.s : 0.6;
  return { x: 0, y: mix(y0, 0.03, e), s: mix(s0, 1, e) + bump, m: p, f: 1, h: 0 };
}

const DEFAULT: State = { x: 0.55, y: 0.05, s: 0.7, m: 0.3, f: 0.6, h: 0.2 };

export default function Orb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;

    // Sur téléphone, la sphère est allégée : maillage plus simple, résolution 1x, 30 images/s,
    // et elle ne démarre qu'une fois la page chargée et le processeur libre, en fondu.
    const start = (): (() => void) => {
      let renderer: THREE.WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: true, powerPreference: small ? "low-power" : "high-performance" });
      } catch {
        canvas.style.display = "none";
        return () => {};
      }
      if (small) {
        canvas.style.opacity = "0";
        canvas.style.transition = "opacity 0.9s ease";
        void getComputedStyle(canvas).opacity; // fixe l'état de départ pour que le fondu se joue
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 7);
      const halfH = Math.tan(THREE.MathUtils.degToRad(16)) * 7;

      const uniforms = {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uVel: { value: 0 },
        uHue: { value: 0 },
        uFade: { value: 1 },
      };
      const geo = new THREE.IcosahedronGeometry(1, small ? 16 : 56);
      const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms });
      const group = new THREE.Group();
      group.add(new THREE.Mesh(geo, mat));
      scene.add(group);

      // Poussière d'étoiles
      const N = small ? 700 : 1600;
      const pos = new Float32Array(N * 3);
      const seed = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const r = 2.2 + Math.random() * 5.5;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
        pos[i * 3 + 1] = r * Math.cos(ph) * 0.6;
        pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
        seed[i] = Math.random();
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      pGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      const pUniforms = { uTime: uniforms.uTime, uPx: { value: 22 } };
      const pMat = new THREE.ShaderMaterial({
        vertexShader: pVert,
        fragmentShader: pFrag,
        uniforms: pUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const stars = new THREE.Points(pGeo, pMat);
      scene.add(stars);

      let w = 0;
      let h = 0;
      const resize = () => {
        w = window.innerWidth;
        h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);
        renderer!.setPixelRatio(dpr);
        renderer!.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        pUniforms.uPx.value = 22 * dpr * (h / 900);
      };
      resize();
      window.addEventListener("resize", resize);

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      /** Téléphone : centre et taille de la boule pour qu'elle tienne entière entre la barre du haut et le titre. */
      const heroFit = (): { y: number; s: number } | null => {
        const text = document.querySelector("[data-orb-text]");
        if (!text) return null;
        const top = (document.querySelector("header")?.getBoundingClientRect().bottom ?? 64) + 12;
        const bottom = text.getBoundingClientRect().top - 16;
        const band = bottom - top;
        if (band < 80) return null;
        const pxPerUnit = h / (2 * halfH);
        const radiusPx = Math.min(band * 0.46, w * 0.36);
        const base = w < 600 ? 0.74 : 0.86;
        const center = (top + bottom) / 2;
        // 1.3 : rayon maximal de la forme déformée, pour un rayon de base de 1.
        return { y: (h / 2 - center) / (h / 2), s: radiusPx / pxPerUnit / (1.3 * base) };
      };

      /** Où doit être la boule pour la position de scroll actuelle ? */
      const target = (): State => {
        const wide = w > 900;
        const mid = h / 2;
        const hero = document.querySelector("[data-orb-hero]");
        let start: State | null = null;
        let startAt = -Infinity;
        if (hero) {
          const r = hero.getBoundingClientRect();
          const total = r.height - h;
          const p = total > 0 ? clamp(-r.top / total) : 0;
          startAt = r.bottom - mid; // centre de l'écran quand le héros se libère
          start = heroState(p, wide, wide ? null : heroFit());
          if (startAt > mid) return start;
        }
        const pts: { at: number; st: State }[] = start ? [{ at: startAt, st: start }] : [];
        document.querySelectorAll("[data-orb]").forEach((el) => {
          const r = el.getBoundingClientRect();
          pts.push({ at: r.top + Math.min(r.height, h) / 2, st: readState(el, wide) });
        });
        if (!pts.length) return wide ? DEFAULT : { ...DEFAULT, x: 0.1, y: 0.4, f: 0.42 };
        if (mid <= pts[0].at) return pts[0].st;
        for (let i = 0; i < pts.length - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          if (mid >= a.at && mid < b.at) return mixState(a.st, b.st, ease((mid - a.at) / Math.max(1, b.at - a.at)));
        }
        return pts[pts.length - 1].st;
      };

      let raf = 0;
      let last = performance.now();
      let lastY = window.scrollY;
      let vel = 0;
      let spin = 0;
      const cur: State = { ...target() };

      // Sur téléphone, les programmes graphiques sont préparés en arrière-plan avant la première image,
      // pour ne pas bloquer la page pendant leur compilation.
      let ready = !small;
      if (small) {
        renderer.compileAsync(scene, camera).then(
          () => (ready = true),
          () => (ready = true),
        );
      }
      const t0 = performance.now();

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (document.hidden) return;
        if (!ready) return;
        if (small && now - last < 30) return; // 30 images/s sur téléphone
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;

        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;
        vel += (clamp(Math.abs(dy) / Math.max(dt, 0.001) / 2800) - vel) * Math.min(1, dt * 6);
        spin += dy * 0.0016;

        const tg = target();
        const k = Math.min(1, dt * 3.2);
        cur.x += (tg.x - cur.x) * k;
        cur.y += (tg.y - cur.y) * k;
        cur.s += (tg.s - cur.s) * k;
        cur.m += (tg.m - cur.m) * k;
        cur.f += (tg.f - cur.f) * k;
        cur.h += (tg.h - cur.h) * k;

        const time = reduce ? 0 : (now - t0) / 1000;
        uniforms.uTime.value = time;
        uniforms.uMorph.value = cur.m;
        uniforms.uVel.value = reduce ? 0 : vel;
        uniforms.uHue.value = cur.h;
        uniforms.uFade.value = cur.f;

        mouse.x += (mouse.tx - mouse.x) * Math.min(1, dt * 3);
        mouse.y += (mouse.ty - mouse.y) * Math.min(1, dt * 3);

        const wide = w > 900;
        const halfW = halfH * camera.aspect;
        group.position.x = cur.x * halfW;
        group.position.y = cur.y * halfH;
        group.scale.setScalar((wide ? 1.15 : w < 600 ? 0.74 : 0.86) * cur.s);
        group.rotation.y = time * 0.12 + mouse.x * 0.5 + spin;
        group.rotation.x = mouse.y * 0.3 + cur.m * 0.4;
        stars.rotation.x = y * 0.00012;
        renderer!.render(scene, camera);
        if (small && canvas.style.opacity === "0") canvas.style.opacity = "1";
      };
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onMove);
        geo.dispose();
        mat.dispose();
        pGeo.dispose();
        pMat.dispose();
        renderer?.dispose();
        renderer?.forceContextLoss(); // rend le contexte WebGL au navigateur tout de suite
      };
    };

    if (!small) return start();

    let stop: (() => void) | null = null;
    let cancelIdle = () => {};
    const go = () => {
      stop = start();
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(go, { timeout: 2500 });
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(go, 1200);
        cancelIdle = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancelIdle();
      stop?.();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
