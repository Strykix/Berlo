import { borne, doux, couvrir, lettrage, ouvrir, portrait, type Effet } from "./gl";

/**
 * Formulaire envoyé : une goutte de verre sort du bouton, prend la forme du triangle de Berlo en cristal, et passe devant
 * « Merci » et le prénom, qu'elle écrit en les déformant comme une lentille. Elle se pose en point final, puis se range dans
 * le message de confirmation.
 * Le verre est calculé rayon par rayon : entrée, traversée, sortie, et une légère séparation des couleurs.
 */
const FRAGMENT = `
uniform vec2 R,C;uniform float D,S,m,G,t,a,b,P,Q;uniform sampler2D T;
mat2 tour(float x){float c=cos(x),s=sin(x);return mat2(c,-s,s,c);}
float tri(vec2 p,vec2 u,vec2 v,vec2 w){
  vec2 e0=v-u,e1=w-v,e2=u-w,v0=p-u,v1=p-v,v2=p-w;
  vec2 q0=v0-e0*clamp(dot(v0,e0)/dot(e0,e0),0.,1.),q1=v1-e1*clamp(dot(v1,e1)/dot(e1,e1),0.,1.),q2=v2-e2*clamp(dot(v2,e2)/dot(e2,e2),0.,1.);
  float s=sign(e0.x*e2.y-e0.y*e2.x);
  vec2 d=min(min(vec2(dot(q0,q0),s*(v0.x*e0.y-v0.y*e0.x)),vec2(dot(q1,q1),s*(v1.x*e1.y-v1.y*e1.x))),vec2(dot(q2,q2),s*(v2.x*e2.y-v2.y*e2.x)));
  return -sqrt(d.x)*sign(d.y);
}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat3 V;
float champ(vec3 p){
  vec3 q=V*p;
  float f=length(p*vec3(1.,1.+.12*sin(t*3.),1.))-.74;
  if(m>0.){
    /* le triangle du logo, évidé, en boudin de verre : coins et tranches arrondis */
    float e=smax(tri(q.xy,vec2(0.,1.03),vec2(-.95,-.6),vec2(.95,-.6))-.1,-tri(q.xy,vec2(0.,.36),vec2(-.36,-.26),vec2(.36,-.26)),.06);
    vec2 w=vec2(e+.19,abs(q.z)-.09);
    f=mix(f,min(max(w.x,w.y),0.)+length(max(w,0.))-.19,m);
  }
  if(G>.01)for(int i=0;i<4;i++){
    float n=float(i),w=n*1.7+t*1.6;
    f=smin(f,length(p-vec3(cos(w)*1.02,sin(w*1.3+n)*.85,sin(w)*.5)*G)-.2*G,.34);
  }
  return f;
}
vec3 normale(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*champ(p+e.xyy)+e.yyx*champ(p+e.yyx)+e.yxy*champ(p+e.yxy)+e.xxx*champ(p+e.xxx));}
float plafonnier(vec3 d,vec3 n,vec3 u,vec2 b,float f){float k=dot(d,n);if(k<=0.)return 0.;vec2 q=abs(vec2(dot(d,u),dot(d,cross(n,u)))/k);q=smoothstep(b+f,b-f,q);return q.x*q.y;}
/* le studio : deux boîtes à lumière blanches, et trois bandeaux aux couleurs du logo */
vec3 studio(vec3 d){
  vec3 c=vec3(2.6)*plafonnier(d,normalize(vec3(-.55,.75,.45)),normalize(vec3(.8,.55,0.)),vec2(.5,.22),.05);
  c+=vec3(2.4)*plafonnier(d,normalize(vec3(.95,.25,.25)),vec3(0.,1.,0.),vec2(.8,.07),.03);
  c+=vec3(0.,1.,.97)*1.5*plafonnier(d,normalize(vec3(-.9,-.1,.4)),vec3(0.,1.,0.),vec2(.9,.12),.16);
  c+=vec3(.5,.2,1.)*1.7*plafonnier(d,normalize(vec3(.1,-.95,.3)),vec3(1.,0.,0.),vec2(.9,.16),.2);
  c+=vec3(1.,.04,.5)*1.6*plafonnier(d,normalize(vec3(.75,-.35,-.55)),vec3(0.,1.,0.),vec2(.9,.14),.18);
  c+=vec3(.0,.8,.85)*plafonnier(d,normalize(vec3(-.6,.5,-.6)),vec3(0.,1.,0.),vec2(.7,.1),.16);
  c+=vec3(.5,.52,.6)*(.05+.22*smoothstep(-.6,1.,d.y+.3*d.x));
  return c;
}
/* ce qu'un rayon trouve derrière le verre : les lettres */
float mots(vec3 p,vec3 d){
  if(d.z>-.06)return 0.;
  vec3 q=p+d*((-1.5-p.z)/d.z);
  vec2 x=(C+vec2(q.x,-q.y)*S/1.3)/R;
  if(x.x<0.||x.y<0.||x.x>1.||x.y>1.)return 0.;
  return texture2D(T,x).a;
}
void main(){
  vec2 p=(vec2(gl_FragCoord.x/D,R.y-gl_FragCoord.y/D)-C)/S;p.y=-p.y;
  gl_FragColor=vec4(0.);
  if(dot(p,p)>2.9)return;
  float ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
  V=mat3(ca,0.,sa,0.,1.,0.,-sa,0.,ca)*mat3(1.,0.,0.,0.,cb,-sb,0.,sb,cb);
  vec3 o=vec3(0.,0.,5.),d=normalize(vec3(p,-5.));
  float k=3.3,f=1.,pres=1.,px=1./(S*D);
  for(int i=0;i<44;i++){f=champ(o+d*k);pres=min(pres,f);if(f<.002||k>6.7)break;k+=f*.92;}
  if(f>.02){
    float l=smoothstep(px*1.6,0.,pres);
    gl_FragColor=vec4(vec3(.75)*l,l);
    return;
  }
  vec3 x=o+d*k,n=normale(x),e=refract(d,n,.68);
  float F=.045+.955*pow(1.-max(dot(-d,n),0.),5.),g=.03;
  for(int i=0;i<26;i++){float s=-champ(x+e*g);if(s<.002)break;g+=max(s,.012);}
  vec3 y=x+e*g,z=-normale(y),c;
  vec3 r0=refract(e,z,1.45),r1=refract(e,z,1.485),r2=refract(e,z,1.525);
  vec3 rebond=reflect(e,z);
  if(dot(r0,r0)<.5)r0=rebond;if(dot(r1,r1)<.5)r1=rebond;if(dot(r2,r2)<.5)r2=rebond;
  /* le cristal n'a pas de couleur à lui : rouge, vert et bleu en sortent chacun dans leur direction */
  c=vec3(studio(r0).r,studio(r1).g,studio(r2).b)*exp(-g*.35);
  c=c*(1.-F)+studio(reflect(d,n))*(F*1.1+.07);
  c+=vec3(.9,.94,1.)*(.035+.6*pow(1.-max(dot(-d,n),0.),2.6));
  /* petit, en point final ou dans le message, il se teinte de blanc comme le logo : sinon on ne le verrait plus */
  c+=Q*vec3(.46,.47,.52)*(.45+.55*smoothstep(-.6,.9,dot(n,normalize(vec3(-.45,.75,.5)))));
  c=c/(1.+.12*c*c);
  c=mix(c,vec3(1.),.94*(1.-F)*smoothstep(.7,1.,m)*vec3(mots(y,r0),mots(y,r1),mots(y,r2)));
  c=pow(min(c,1.),vec3(.9));
  gl_FragColor=vec4(c,min(1.,max(P,.3+max(max(c.r,c.g),c.b))));
}`;

let prete: Effet | null = null;
export const preparer = () => { prete ??= ouvrir(FRAGMENT); return !!prete; };

/** Le prénom tel qu'il a été tapé, s'il tient en grand ; sinon on dit seulement merci. */
export const prenomCourt = (nom: string) => { const m = nom.trim().split(/\s+/)[0] ?? ""; return m.length > 1 && m.length <= 14 ? m[0].toLocaleUpperCase("fr") + m.slice(1) : ""; };

/** `place` rend la boîte du message où le verre va se ranger ; `ranger` reçoit sa dernière image. */
export function remercier(depart: DOMRect, nom: string, place: () => HTMLElement | null, ranger: (image: string) => void): boolean {
  if (!preparer()) return false;
  const g = prete!, tel = portrait();
  prete = null;
  const fond = document.createElement("div");
  fond.className = "effet effet-merci";
  fond.setAttribute("aria-hidden", "true");
  const { l, h, marge, tenir, rendre } = couvrir(fond), prenom = prenomCourt(nom);
  const net = lettrage(prenom ? (tel ? ["Merci", prenom] : [`Merci ${prenom}`]) : ["Merci"], l, h, Math.min(2, devicePixelRatio || 1), "#fff", 0.88, tel && prenom ? 0.42 : 0.44, 0.52);
  fond.append(net.c, g.c);
  const pixels = tel ? 5.2e5 : 1.5e6;
  g.cadrer(l, h, pixels);
  g.texture(net.c);

  const grand = tel ? Math.min(l * 0.25, h * 0.15) : Math.min(h * 0.235, l * 0.15);
  const point = net.taille * 0.23, A = [l * 0.1, h * 0.5], B = [net.fin.x + net.taille * 0.3, net.fin.y - point * 0.78];
  const X0 = depart.left + depart.width / 2, Y0 = depart.top + depart.height / 2 + marge;
  const PART = 820, PASSE = 1500, POSE = 650, RANGE = 820, TOTAL = PART + PASSE + POSE + RANGE;
  let debut = 0, avance = 0;
  const passer = (e: Event) => { if (!(e instanceof KeyboardEvent) || e.key === "Escape") avance = Math.max(avance, 1); };
  addEventListener("keydown", passer);
  fond.addEventListener("pointerdown", passer);
  const m2 = (u: number, v: number, k: number) => u + (v - u) * k;

  const poser = (t: number, ms: number) => {
    const k1 = doux(t, 0, PART), k2 = doux(t, PART * 0.8, PART + PASSE), k3 = doux(t, TOTAL - RANGE, TOTAL), boite = place()?.getBoundingClientRect();
    let x = m2(m2(X0, A[0], k1), B[0], k2), y = m2(m2(Y0, A[1], k1) - Math.sin(Math.PI * k1) * h * 0.06, B[1], k2), s = m2(m2(grand * 0.22, grand, doux(t, 0, PART * 0.9)), point, doux(t, PART + PASSE * 0.5, PART + PASSE));
    if (boite) { x = m2(x, boite.left + boite.width / 2, k3); y = m2(y, boite.top + boite.height / 2 + marge, k3); s = m2(s, boite.width / 2.75, k3); }
    g.u("C", x, y);
    g.u("S", s);
    g.u("t", (ms / 1000) % 600);
    g.u("Q", doux(t, PART + PASSE * 0.6, PART + PASSE));
    // opaque seulement devant les lettres, sinon on les verrait en double ; transparent ailleurs
    g.u("P", doux(t, PART * 0.3, PART * 0.8) * (1 - doux(t, TOTAL - RANGE * 0.5, TOTAL - 80)));
    g.u("m", doux(t, PART * 0.3, PART * 1.02));
    g.u("G", (1 - doux(t, PART * 0.35, PART * 1.1)) * borne(t / 260));
    // un tour et demi en passant devant les lettres, puis de face
    g.u("a", 5.2 * (1 - doux(t, 0, PART + PASSE)) + 6.283 * k3 + 0.42);
    g.u("b", 0.2 + 0.35 * Math.sin(Math.PI * k2));
    // les lettres apparaissent dans le sillage du verre, et s'effacent dans le même sens
    const vu = borne(x / l), sort = doux(t, TOTAL - RANGE, TOTAL - RANGE * 0.4) * 100;
    if (k3 === 0) net.c.style.clipPath = `inset(0 ${100 - vu * 100}% 0 0)`;
    else net.c.style.clipPath = `inset(0 0 0 ${sort}%)`;
    net.c.style.visibility = t < PART * 0.8 ? "hidden" : "visible";
    fond.style.setProperty("--nuit", String(borne(t / 380) * (1 - doux(t, TOTAL - RANGE * 0.62, TOTAL - 60))));
  };

  const image = (ms: number) => {
    debut ||= ms;
    // un appui ou Échap : on saute à la dernière étape
    if (avance === 1 && ms - debut < TOTAL - RANGE) { debut = ms - (TOTAL - RANGE); avance = 2; }
    const t = ms - debut;
    tenir();
    poser(Math.min(t, TOTAL), ms);
    g.dessiner(ms);
    if (t < TOTAL) return void requestAnimationFrame(image);
    removeEventListener("keydown", passer);
    rendre();
    // la dernière image, nette, reste dans le message
    const c = place()?.clientWidth ?? 120;
    g.cadrer(c, c, c * c * 9, 3);
    g.u("C", c / 2, c / 2);
    g.u("S", c / 2.75);
    g.dessiner();
    ranger(g.c.toDataURL());
    g.cadrer(l, h, pixels);
    poser(TOTAL, ms);
    g.dessiner();
    requestAnimationFrame(() => requestAnimationFrame(() => { fond.remove(); g.detruire(); }));
  };
  requestAnimationFrame(image);
  return true;
}
