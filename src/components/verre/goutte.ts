import { borne, doux, couvrir, lettrage, ouvrir, portrait, type Effet } from "./gl";

/**
 * « Réserver un appel » : le verre du bouton devient liquide, monte jusqu'à couvrir l'écran, pose la question en grand,
 * puis se retire dans le bouton du formulaire. La page change d'endroit pendant qu'elle est cachée.
 */
const FRAGMENT = `
uniform vec2 R;uniform float D,r,t,m,k,e0,P;uniform vec4 B;uniform sampler2D T;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float champ(vec2 p){
  vec2 q=p-B.xy;float c=min(B.z,B.w);vec2 b=abs(q)-B.zw+c;
  float a=atan(q.y,q.x+.001);
  float f=length(max(b,0.))+min(max(b.x,b.y),0.)-c-r*(1.+.075*sin(a*3.+t*2.1)+.05*sin(a*5.-t*1.7)+.03*sin(a*8.+t*2.9));
  for(int i=0;i<7;i++){
    float n=float(i),w=n*2.399+k,s=.5+.5*sin(n*5.3+k);
    vec2 o=vec2(cos(w),sin(w))*(r*(1.1+.16*s)+c*.4);
    f=smin(f,length(q-o)-min(r,150.)*(.16+.2*s),24.+min(r,300.)*.32);
  }
  return f;
}
float boite(vec2 p,vec2 b,float f){vec2 q=smoothstep(b+f,b-f,abs(p));return q.x*q.y;}
/* les trois couleurs du logo : cyan, violet, rose */
vec3 irise(float x){return mix(mix(vec3(0.,.87,.85),vec3(.5,.22,1.),smoothstep(0.,.5,x)),vec3(1.,.05,.5),smoothstep(.5,1.,x));}
void main(){
  vec2 p=vec2(gl_FragCoord.x/D,R.y-gl_FragCoord.y/D);
  float f=champ(p);
  if(f>1.5){gl_FragColor=vec4(0.);return;}
  float e=min(110.,18.+r*.25),L=clamp(-f/e,0.,1.),o=1.-L;
  vec2 g=vec2(0.);
  if(o>0.){g=vec2(champ(p+vec2(1.5,0.)),champ(p+vec2(0.,1.5)))-f;g/=max(length(g),.001);}
  /* la surface : bombée au bord, parcourue de vagues lentes à l'intérieur */
  vec2 u=p/min(R.x,R.y)*2.6;
  u+=.42*vec2(sin(u.y*1.7+t*1.5),cos(u.x*1.5-t*1.2));
  u+=.24*vec2(sin(u.y*3.3-t*1.9),cos(u.x*2.9+t*1.6));
  vec2 v=vec2(cos(u.x*2.1+u.y*1.3+t*.8)+.5*cos(u.x*3.7-u.y*2.2-t),cos(u.y*2.3-u.x*1.1-t*.9)+.5*sin(u.y*4.1+u.x*1.9+t));
  vec3 n=normalize(vec3(g*o*o*2.6+v*.24*L,1.));
  /* un verre noir : on y voit ce qui s'y reflète, et, sur ses bords seulement, la lumière qu'il décompose */
  float c=.5+.5*dot(normalize(vec3(-.45,-.8,.5)),n),cote=dot(g,vec2(.8,.6)),b=smoothstep(.5,1.,o);
  vec3 A=vec3(.028,.028,.034)+vec3(.2,.2,.225)*pow(smoothstep(.5,1.,c),3.);
  A+=irise(.5+.5*cote)*b*b*(1.-smoothstep(.93,1.,o))*(.3+.7*abs(cote));
  /* trois lampes de studio qui glissent sur la surface, et le liseré ; un filet de couleur borde les reflets, comme au bord d'un verre */
  vec3 q=reflect(vec3(0.,0.,-1.),n);
  vec2 h=q.xy;
  vec3 s=vec3(boite(h-vec2(-.36,-.6),vec2(.34,.07),.035),boite(h-vec2(-.35,-.615),vec2(.34,.07),.035),boite(h-vec2(-.34,-.63),vec2(.34,.07),.035))*.62;
  s+=vec3(boite(h-vec2(.55,.5),vec2(.045,.34),.03),boite(h-vec2(.54,.51),vec2(.045,.34),.03),boite(h-vec2(.53,.52),vec2(.045,.34),.03))*.5;
  s+=boite(h-vec2(-.1,-.24),vec2(.5,.016),.03)*.16;
  s=min(vec3(1.),s*(.55+.45*o)+smoothstep(.86,.98,o)*(.25+.75*abs(cote)));
  A=mix(A,vec3(1.),s);
  /* les mots, vus à travers les vagues, et avalés avec la goutte quand elle se retire (e0) ; chaque couleur dévie un peu plus que la précédente */
  vec2 w=B.xy+(p-B.xy)/e0,x=n.xy*(26.+90.*(1.-m));
  vec3 l=vec3(texture2D(T,(w+x*.84)/R).a,texture2D(T,(w+x)/R).a,texture2D(T,(w+x*1.18)/R).a)*smoothstep(0.,.45,m-.35*(1.-w.x/R.x));
  A=mix(A,vec3(1.),l);
  float a=smoothstep(1.5,-.5,f),plein=max(P,max(max(A.r,A.g),A.b));
  gl_FragColor=vec4(min(A,1.)*a,a*min(plein,1.));
}`;

let prete: Effet | null = null;
/** Au survol ou au premier contact du doigt : le programme est compilé avant le clic. */
export const preparer = () => { prete ??= ouvrir(FRAGMENT); return !!prete; };

/** `arriver` déplace la page quand elle est cachée, et rend de quoi retrouver le bouton du formulaire. */
export function plonger(bouton: Element, arriver: () => Promise<() => DOMRect | null>): Promise<boolean> {
  if (!preparer()) return Promise.resolve(false);
  const g = prete!, tel = portrait(), b = bouton.getBoundingClientRect();
  prete = null;
  const { l, h, marge, tenir, rendre } = couvrir(g.c), MONTE = 640, LIT = 680, DESCEND = 760;
  g.cadrer(l, h, tel ? 1.1e6 : 2.6e6);
  g.texture(lettrage(tel ? ["On", "s’appelle ?"] : ["On s’appelle ?"], l, h, g.d, "#000", 0.84, tel ? 0.36 : 0.4).c);
  const hasard = Math.random() * 6.28;
  g.u("k", hasard);
  g.u("e0", 1);
  let phase = 0, debut = 0, cible: (() => DOMRect | null) | null = null, dernier = { x: l / 2, y: h * 0.7, w: 120, h: 25 }, vite = false;
  const presser = () => { vite = true; };
  addEventListener("keydown", presser);
  g.c.addEventListener("pointerdown", presser);
  /** Le rayon qui couvre tout l'écran depuis un point, creux des vagues compris. */
  const portee = (x: number, y: number) => Math.hypot(Math.max(x, l - x), Math.max(y, h - y)) * 1.22 + 40;
  const depuis = (x: number, y: number, w: number, hb: number) => g.u("B", x, y, w, hb);

  return new Promise((fini) => {
    const image = (ms: number) => {
      debut ||= ms;
      const t = ms - debut;
      tenir();
      g.u("t", (ms / 1000) % 1000);
      if (phase === 0) {
        const k = borne(t / MONTE), x = b.left + b.width / 2, y = b.top + b.height / 2 + marge;
        depuis(x, y, b.width / 2, b.height / 2);
        g.u("r", portee(x, y) * Math.pow(k, 2.3) + 10 * Math.sin(Math.PI * borne(k * 3)));
        g.u("m", borne((t - MONTE * 0.5) / 620));
        g.u("P", 0.45 + 0.55 * doux(k, 0.25, 0.75));
        if (k === 1) { phase = 1; debut = ms; arriver().then((c) => { cible = c; }, () => { cible = () => null; }); }
      } else if (phase === 1) {
        g.u("m", borne((t + MONTE * 0.5) / 620));
        if (cible && t > (vite ? 60 : LIT)) { phase = 2; debut = ms; }
      } else {
        const c = cible?.(), k = borne(t / DESCEND);
        if (c?.width) dernier = { x: c.left + c.width / 2, y: c.top + c.height / 2 + marge, w: c.width / 2, h: c.height / 2 };
        depuis(dernier.x, dernier.y, dernier.w, dernier.h);
        const reste = Math.pow(1 - k, 2.1);
        g.u("r", portee(dernier.x, dernier.y) * reste);
        g.u("e0", Math.max(reste, 0.001));
        g.u("m", 1 - doux(k, 0.62, 0.8));
        g.u("P", 1 - 0.55 * doux(k, 0.2, 0.7));
        if (k === 1) {
          removeEventListener("keydown", presser);
          rendre();
          g.c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }).finished.finally(() => g.detruire());
          g.dessiner();
          return fini(true);
        }
      }
      g.dessiner(ms);
      requestAnimationFrame(image);
    };
    requestAnimationFrame(image);
  });
}
