/* Ana sayfadaki gerçek zamanlı bardak. Kütüphane yok: ışık, her nokta için camın, çayın ve tabağın içinden geçirilir (WebGL2).
   Ölçüler kaynak/blender/model3b.py ile Blender modelinden gelir. site.js bunu sayfa açıldıktan sonra indirir; olmazsa duran çizim kalır. */
(() => {
  'use strict';
  const MODEL = '{"profil": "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", "kasik": [0.98393, -0.15584, -0.08716, 0.15643, 0.98769, 0.0, 0.08608, -0.01363, 0.99619, 2.75, -4.05, 1.12], "seker": [[0.12119, 0.98328, 0.13589, -0.96319, 0.08339, 0.25557, 0.23997, -0.16186, 0.95719, -3.13672, 2.11574, 1.45264], [-0.81975, 0.51373, 0.25316, -0.4943, -0.85789, 0.14033, 0.28928, -0.0101, 0.95719, -3.78126, 0.13204, 1.45264]]}';
  const TEPE = `#version 300 es
in vec2 k;out vec2 uv;void main(){uv=k*.5+.5;gl_Position=vec4(k,0.,1.);}`;
  const KARIS = `#version 300 es
precision highp float;uniform sampler2D A,B;uniform float w;in vec2 uv;out vec4 c;void main(){c=mix(texture(A,uv),texture(B,uv),w);}`;
  const BAS = `#version 300 es
precision highp float;uniform sampler2D A;in vec2 uv;out vec4 c;void main(){c=vec4(texture(A,uv).rgb,1.);}`;
  const CIZ = nes => `#version 300 es
#define NES ${nes}
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D P;uniform sampler2D D;
uniform vec2 uBoy,uTit;uniform vec4 uKam;            // kayma x,y, yakınlık
uniform float uSu,uZaman;uniform vec3 uDalga;        // çay: eğim x,y ve halka dalgası
uniform mat3 uKasikR,uSekR0,uSekR1;uniform vec3 uKasikT,uSekT0,uSekT1;
uniform vec4 uNes[2];                                // x, y, dönme, kesim yüksekliği
uniform vec2 uHal[2];                                // kesimin altı ve üstü: 0 yok, 1 gerçek, 2 tel kafes
in vec2 uv;out vec4 renk;
const vec3 L=vec3(.59620,.66216,.45399);
const vec3 KAGIT=vec3(.8796,.4287,.0284),GOLGE=vec3(.300,.130,.0004);
float don,kes;vec2 yer,hal;float S,Cc;
void sec(int i){yer=uNes[i].xy;don=uNes[i].z;kes=uNes[i].w;hal=uHal[i];S=sin(don);Cc=cos(don);}
float durum(float z){return z<kes?hal.x:hal.y;}
vec3 geri(vec3 p){return vec3(Cc*p.x+S*p.y,-S*p.x+Cc*p.y,p.z);}     // dönen takımın kendi eksenine
vec3 ileri(vec3 p){return vec3(Cc*p.x-S*p.y,S*p.x+Cc*p.y,p.z);}
vec4 kesit(int s,float u){return textureLod(P,vec2((clamp(u,0.,1.)*255.+.5)/256.,(float(s)+.5)/3.),0.);}
float kutuPano(vec3 o,vec3 d,vec3 c,vec3 hedef,vec2 b){
  vec3 n=normalize(c-hedef);float k=dot(d,n);if(abs(k)<1e-4)return 0.;float t=dot(c-o,n)/k;if(t<0.)return 0.;
  vec3 q=o+d*t-c,x=normalize(cross(vec3(0,0,1),n)),y=cross(n,x);vec2 e=abs(vec2(dot(q,x),dot(q,y)))/b;
  return smoothstep(1.06,.94,e.x)*smoothstep(1.03,.97,e.y);}
vec3 cevre(vec3 o,vec3 d){                            // yansımada görünen dünya: gök, kâğıt, tabak, iki parlak pano
  vec3 c;
  if(d.z<0.){vec2 q=(o+d*(o.z/-d.z)).xy;float r=length(q);c=r<5.7?vec3(.72,.68,.62):KAGIT;if(r>5.7){vec2 g=q+vec2(3.2,3.6);c=mix(GOLGE*1.6,c,smoothstep(4.5,6.5,length(g)));}}
  else c=mix(vec3(.50,.56,.60),vec3(1.,.98,.95),clamp(d.z/.75,0.,1.))*mix(.14,.46,smoothstep(.02,.38,d.z));
  c+=kutuPano(o,d,vec3(-40,-24,14),vec3(0,0,5),vec2(4.5,22))*9.;
  c+=kutuPano(o,d,vec3(44,-2,16),vec3(0,0,5),vec2(2.,22))*7.;
  c+=smoothstep(.9994,.9998,dot(d,L))*60.;
  return c;}
float frenel(float c,float f0){return f0+(1.-f0)*pow(clamp(1.-c,0.,1.),5.);}

/* ---- bardak: üç sınır (dış cam, iç cam, çayın yüzü) ---- */
float suYuz(vec2 p,float r,float ri){return uSu+dot(uDalga.xy,p)+uDalga.z*cos(r*4.2-uZaman*13.)*exp(-r*.35)+.11*exp(-max(ri-r,0.)/.13);}
vec3 sinir(vec3 p){                                   // p.z bardağın tabanından
  vec4 q=kesit(0,p.z/8.8);float r=length(p.xy);
  float a=max(max((r-q.x)/sqrt(1.+q.y*q.y),p.z-8.76),-p.z);
  a=max(a,p.z+.42-kes);
  float b=p.z<1.75?(length(vec2(r/2.224,(p.z-1.75)/.97))-1.)*.9:(r-q.z)/sqrt(1.+q.w*q.w);
  return vec3(a,b,(p.z-suYuz(p.xy,r,p.z<1.75?2.2:q.z))*.86);}
vec3 disN(vec3 p){vec4 q=kesit(0,p.z/8.8);if(p.z>8.74||p.z+.42>kes-.012)return vec3(0,0,1);if(p.z<.012)return vec3(0,0,-1);return normalize(vec3(p.xy/max(length(p.xy),1e-4),-q.y));}
vec3 icN(vec3 p){if(p.z<1.75)return normalize(vec3(p.xy/(2.224*2.224),(p.z-1.75)/(.97*.97)));vec4 q=kesit(0,p.z/8.8);return normalize(vec3(p.xy/max(length(p.xy),1e-4),-q.w));}
vec3 suN(vec3 p){float r=max(length(p.xy),1e-3),ri=p.z<1.75?2.2:kesit(0,p.z/8.8).z;
  float g=uDalga.z*exp(-r*.35)*(-4.2*sin(r*4.2-uZaman*13.)-.35*cos(r*4.2-uZaman*13.))+.11/.13*exp(-max(ri-r,0.)/.13);
  return normalize(vec3(-uDalga.xy-p.xy/r*g,1.));}
int ortam(vec3 d){return d.x>0.?0:d.y>0.?1:d.z>0.?2:3;}
bool silindir(vec3 o,vec3 d,float R,float z0,float z1,out float a,out float b){
  float A=dot(d.xy,d.xy),B=dot(o.xy,d.xy),C=dot(o.xy,o.xy)-R*R,k=B*B-A*C;if(k<0.)return false;
  k=sqrt(k);a=(-B-k)/A;b=(-B+k)/A;float u=(z0-o.z)/d.z,v=(z1-o.z)/d.z;a=max(a,min(u,v));b=min(b,max(u,v));a=max(a,0.);return b>a;}

/* ---- opak eşyalar ---- */
float tabak(vec3 o,vec3 d){float a,b;if(!silindir(o,d,5.77,0.,1.80,a,b))return 1e9;
  float t=a,son=1e9;for(int i=0;i<34;i++){vec3 p=o+d*t;float r=length(p.xy);vec4 q=kesit(1,r/5.8);
    float s=max(max((p.z-q.x)/sqrt(1.+q.y*q.y),(q.z-p.z)/sqrt(1.+min(q.w*q.w,4.))),r-5.76);
    if(s<.006){son=t;break;}t+=max(s*.9,.008);if(t>b)break;}return son;}
float seker(vec3 o,vec3 d,mat3 R,vec3 T,out vec3 n){
  vec3 a=(o-T)*R,b=d*R,h=vec3(.75,.75,.575),m=1./b,k=abs(m)*h,q=-m*a-k,w=-m*a+k;
  float t=max(max(q.x,q.y),q.z),u=min(min(w.x,w.y),w.z);if(t>u||u<0.||t<0.)return 1e9;
  vec3 p=a+b*t,e=p/h;vec3 y=sign(e)*smoothstep(vec3(.80),vec3(1.04),abs(e));     // pahlı kenar
  vec3 g=fract(sin(dot(floor(p*9.),vec3(12.9,78.2,37.7))+vec3(0,2,4))*43758.5)-.5;
  n=normalize(R*(normalize(y+1e-4)+g*.16));return t;}
float kasikYuz(vec2 q,out float w,out vec3 n){vec4 k=kesit(2,q.x/11.6+.5);w=k.x;float y=q.y/max(w,.02);float z=k.y-k.z*(1.-y*y);n=normalize(vec3(-k.w,-2.*k.z*y/max(w,.02),1.));return z;}
float kasik(vec3 o,vec3 d,out vec3 n){vec3 a=(o-uKasikT)*uKasikR,b=d*uKasikR;
  vec3 m=1./b,h=vec3(5.8,1.02,.86),c=vec3(0,0,.21),k=abs(m)*h,q=-m*(a-c)-k,w=-m*(a-c)+k;
  float t=max(max(max(q.x,q.y),q.z),0.),u=min(min(w.x,w.y),w.z);if(t>u)return 1e9;
  float kal=.045,son=1e9;n=vec3(0,0,1);
  for(int i=0;i<40;i++){vec3 p=a+b*t;float g;vec3 N;float z=kasikYuz(p.xy,g,N);float s=max(abs(p.z-z)*N.z-kal,abs(p.y)-g);
    if(s<.006&&abs(p.x)<5.79){n=uKasikR*(b.z<0.?N:-N);if(abs(p.y)>g-.03)n=normalize(n+uKasikR*vec3(0,sign(p.y)*1.2,0));son=t;break;}
    t+=max(s*.75,.012);if(t>u)break;}return son;}

/* ---- güneş: bir noktaya camdan ve çaydan geçerek gelen ışık ---- */
float izgara(float v,float g,float w){return smoothstep(w+g,max(w-g,0.),abs(v));}
float telBardak(vec3 p,vec3 n,float px,float z){      // dış yüzeyde tel: 24 boylam, 11 halka
  float r=length(p.xy),a=atan(p.y,p.x)-don;a=(fract(a*24./6.2831853+.5)-.5)*6.2831853/24.*r;
  float h=(fract((z-.10)/.852+.5)-.5)*.852;
  return max(izgara(a,px,.028),izgara(h/max(length(n.xy),.3),px,.028));}
float telTabak(vec2 p,float px){float r=length(p),a=atan(p.y,p.x)-don;a=(fract(a*32./6.2831853+.5)-.5)*6.2831853/32.*r;
  float h=min(min(abs(r-5.72),abs(r-4.6)),min(abs(r-3.4),abs(r-2.42)));return r>5.76||r<1.9?0.:max(izgara(a,px,.028),izgara(h,px,.030));}
float telSu(vec2 p,float px,float R){float r=length(p);if(r>R)return 0.;float a=atan(p.y,p.x)-don;a=(fract(a*24./6.2831853+.5)-.5)*6.2831853/24.*r;
  return max(izgara(a,px,.022),izgara(min(abs(r-R*.5),abs(r-R)),px,.026));}
float telIz(vec3 o,vec3 d,float px,out float tilk){    // ışın boyunca telin örtüsü
  float a,b,ort=0.;tilk=1e9;
  float t=(1.0-o.z)/d.z;                               // tabak: ışın eğri yüze adım adım oturur
  for(int i=0;i<7;i++){float r=length((o+d*t).xy);t=mix(t,(kesit(1,clamp(r,2.6,5.7)/5.8).x-o.z)/d.z,.65);}
  if(t>0.){vec3 p=o+d*t;if(durum(p.z)>1.5){float e=telTabak(p.xy,px);if(e>.02)tilk=t;ort=e;}}
  vec3 q=o-vec3(0,0,.42);
  if(silindir(q,d,2.80,.02,8.74,a,b)){
    float s=(uSu-q.z)/d.z;if(s>a&&s<b){vec3 p=q+d*s;if(durum(p.z+.42)>1.5){float e=telSu(p.xy,px,kesit(0,p.z/8.8).z);if(e>.02)tilk=min(tilk,s);ort=1.-(1.-ort)*(1.-e*.85);}}
    float yan=1.;t=a;vec3 p=q+d*t;vec4 k=kesit(0,p.z/8.8);yan=sign(length(p.xy)-k.x);
    for(int i=0;i<26;i++){p=q+d*t;k=kesit(0,p.z/8.8);float g=(length(p.xy)-k.x)/sqrt(1.+k.y*k.y);
      if(g*yan<0.){yan=-yan;vec3 n=normalize(vec3(p.xy/length(p.xy),-k.y));if(durum(p.z+.42)>1.5){float e=telBardak(p,n,px/max(abs(dot(n,d)),.25),p.z);if(e>.02)tilk=min(tilk,t);ort=1.-(1.-ort)*(1.-e);}t+=.05;continue;}
      t+=max(abs(g)*.92,.02);if(t>b)break;}
  }
  return ort;}
vec3 gunes(vec3 P,bool kagit){vec3 v=vec3(1);
  for(int i=0;i<NES;i++){sec(i);if(hal.x+hal.y<.5)continue;
    vec3 p=P-vec3(yer,0.);
    if(dot(p.xy,L.xy)>9.||abs(p.x*L.y-p.y*L.x)>9.4)continue;
    if(durum(.8)>.5&&durum(.8)<1.5){                   // gerçek takım
      if(kagit){float t=(1.7-p.z)/L.z;vec2 q=p.xy+L.xy*t;v*=smoothstep(5.72-t*.022,5.76+t*.022,length(q));
        v*=mix(1.,smoothstep(2.2,6.4,length(p.xy)),.55);}
      vec3 g=geri(p),l=geri(L);
      vec3 n;if(seker(g+l*.05,l,uSekR0,uSekT0,n)<1e8)v*=.12;if(seker(g+l*.05,l,uSekR1,uSekT1,n)<1e8)v*=.12;
      vec3 kq=(g-uKasikT)*uKasikR,kb=l*uKasikR;float t=0.;vec4 kk;
      for(int m=0;m<4;m++){kk=kesit(2,(kq.x+kb.x*t)/11.6+.5);t=(kk.y-kk.z*.5-kq.z)/kb.z;}
      if(t>.08){vec3 q=kq+kb*t;float y=.02+t*.02;v*=1.-smoothstep(y,-y,abs(q.y)-kk.x)*smoothstep(5.82,5.74,abs(q.x));}
      float a,b;vec3 o=p-vec3(0,0,.42);
      if(silindir(o,L,2.95,max(.0,o.z),8.8,a,b)){
        float cay=0.,cam=0.,h=(b-a)/20.;
        for(int j=0;j<20;j++){vec3 q=o+L*(a+h*(float(j)+.5));if(q.z+.42>kes||durum(q.z+.42)>1.5)continue;vec4 k=kesit(0,q.z/8.8);float r=length(q.xy),y=.05+.010*(a+h*float(j));
          float ic=smoothstep(y,-y,r-k.z)*smoothstep(.7,1.5,q.z);
          cay+=ic*smoothstep(.12,-.12,q.z-uSu)*h;cam+=(smoothstep(y,-y,r-k.x)-ic)*h;}
        float tz=clamp((a>0.?a:0.)/14.,0.,1.);
        v*=exp(-cay*vec3(.012,.205,.30))*mix(vec3(1),exp(-cam*vec3(.85)),.9);
      }
    }
#if NES==2
    if(hal.x>1.5||hal.y>1.5){float t;v*=1.-telIz(p,L,.03+.03*clamp(length(p.xy)/14.,0.,1.),t)*mix(.62,.40,clamp(length(p.xy)/16.,0.,1.));}
#endif
  }
  return v;}

/* ---- opak yüzeylerin rengi ---- */
struct Vur{float t;int ne;vec3 n;};
Vur opak(vec3 o,vec3 d){                               // seçili takım; o,d takımın ekseninde
  Vur v=Vur(1e9,0,vec3(0,0,1));
  if(d.z<-1e-4)v.t=-o.z/d.z;
  if(durum(.6)<.5||durum(.6)>1.5)return v;
  float t=tabak(o,d);if(t<v.t&&(o+d*t).z<kes){v.t=t;v.ne=1;}
  vec3 a=geri(o),b=geri(d),n;
  t=seker(a,b,uSekR0,uSekT0,n);if(t<v.t&&(o+d*t).z<kes){v.t=t;v.ne=2;v.n=ileri(n);}
  t=seker(a,b,uSekR1,uSekT1,n);if(t<v.t&&(o+d*t).z<kes){v.t=t;v.ne=2;v.n=ileri(n);}
  t=kasik(a,b,n);if(t<v.t&&(o+d*t).z<kes){v.t=t;v.ne=3;v.n=ileri(n);}
  return v;}
vec3 opakRenk(vec3 o,vec3 d,Vur v,vec3 n,vec3 is){     // is: noktaya düşen güneş, tek yerde hesaplanır
  vec3 p=o+d*v.t,y=reflect(d,n);if(v.ne==3)y.z=abs(y.z)+.02;vec3 e=min(cevre(p,y),vec3(12.));
  if(v.ne==3){vec2 h=normalize(y.xy+1e-4);float u=-dot(p.xy,h),k=length(p.xy+h*u),z=p.z+y.z/max(length(y.xy),1e-3)*u;   // çelikte bardağın yansıması
    if(u>0.)e=mix(e,vec3(.30,.035,.012),smoothstep(2.25,1.9,k)*smoothstep(8.4,7.6,z));}
  if(v.ne==0)return mix(GOLGE,KAGIT,is);
  float s=max(dot(n,L),0.);
  if(v.ne==3)return vec3(.80,.79,.77)*e*mix(vec3(.55),vec3(1),is)+vec3(.10)*s*is;
  if(v.ne==2)return vec3(.80,.78,.75)*(1.45*max(dot(n,L)*.86+.14,0.)*is*vec3(1.,.95,.86)+vec3(.60,.52,.49)*(.70+.30*n.z));
  float r=length(p.xy);if(p.z<kesit(1,r/5.8).x-.05)return vec3(.42,.27,.13)*.55;
  vec2 q=geri(p).xy/11.52*vec2(1,-1)+.5;
  vec3 a=pow(textureLod(D,q,uKam.w).rgb,vec3(2.2));
  vec3 c=a*(s/L.z*is*vec3(.80,.765,.70)+vec3(.250,.212,.197)*mix(.65,1.,smoothstep(1.6,3.3,r)));
  return c+frenel(dot(-d,n),.035)*.8*min(e,vec3(3.));}
vec3 yuzN(vec3 p,Vur v){
  if(v.ne!=1)return v.n;
  float r=length(p.xy);vec4 k=kesit(1,r/5.8);
  return p.z<k.x-.05||r>5.73?normalize(vec3(p.xy/r,-.6)):normalize(vec3(-p.xy/max(r,1e-3)*k.y,1.));}

/* ---- camdan geçen ışın ---- */
bool bardak(inout vec3 o,inout vec3 yon,inout vec3 gec,inout vec3 ek){
  vec3 d=yon;  float a,b;vec3 q=o-vec3(0,0,.42);if(!silindir(q,d,2.80,0.,8.77,a,b))return false;
  vec3 p=q+d*a,bas=d;int m=0;bool girdi=false;float yol=0.;
  if(durum(p.z+.42)>1.5&&hal.x>1.5)return false;
  m=ortam(sinir(p));if(m==1&&a>0.)m=0;
  for(int i=0;i<90;i++){
    vec3 s=sinir(p);
    int y=ortam(s);
    if(y!=m){
      vec3 n;bool cay=false;
      if(m==0||y==0)n=disN(p);else if(m==1||y==1)n=icN(p);else{n=suN(p);cay=true;}
      float n1=m==1?1.47:m==3?1.333:1.,n2=y==1?1.47:y==3?1.333:1.;
      if((m==0||y==0)&&p.z>8.15&&p.z<8.34&&(m==1||y==1)&&(length(p.xy)>kesit(0,p.z/8.8).x-.05)&&uHal[0].x>0.){      // yaldız
        vec3 N=dot(n,d)<0.?n:-n;ek+=gec*vec3(.86,.50,.14)*(min(cevre(p,reflect(d,N)),vec3(2.4))*.75+.16);gec=vec3(0);o=p+vec3(0,0,.42);return true;}
      if(dot(n,d)>0.)n=-n;
      girdi=true;
      if(n1!=n2){
        float c=-dot(n,d),f=frenel(c,pow((n1-n2)/(n1+n2),2.));vec3 r=refract(d,n,n1/n2);
        if(r==vec3(0)){d=reflect(d,n);p+=n*.012+d*.004;continue;}
        if(m==0)gec*=mix(.38,1.,smoothstep(.02,.34,c))*mix(1.,.26,smoothstep(8.60,8.72,p.z));   // kenarda ve ağızda koyu çizgi
        if(n1<n2&&(m==0||cay)){ek+=gec*f*min(cevre(p,reflect(d,n)),vec3(12.));gec*=1.-f;}
        d=r;
      }
      m=y;p+=d*.004;if(m==0&&girdi&&p.z<8.7)break;continue;
    }
    float t=m==0?s.x:m==1?min(-s.x,s.y):m==2?min(-s.y,s.z):min(-s.y,-s.z);
    t=max(t*.94,.007);
    if(m==3){vec3 k=exp(-t*vec3(.115,.76,.98)*.86);ek+=gec*t*vec3(.030,.0032,.0001);gec*=k;}
    if(m==1)gec*=exp(-t*vec3(.045,.030,.038));
    p+=d*t;
    if(m==0&&(p.z<-.01||p.z>8.8||length(p.xy)>2.86))break;
  }
  if(girdi){o=p+vec3(0,0,.42);yon=d;}return girdi;}

vec3 ton(vec3 c){float m=max(c.r,max(c.g,c.b));if(m>.90){float k=1.-.1*.1/(m-.80+.0),y=.90+.1*(1.-exp(-(m-.90)*2.2));c*=y/m;c=mix(c,vec3(y),1.-1./(.13*(m-y)+1.));}return c;}
vec3 srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
void main(){
  vec2 q=(gl_FragCoord.xy+uTit)/uBoy*2.-1.;
  vec3 K=vec3(-3.9,-66.,34.6),h=vec3(-3.9,0.,.6),w=normalize(h-K),x=normalize(cross(w,vec3(0,0,1))),y=cross(x,w);
  float g=18./95./uKam.z;vec3 d=normalize(w+x*(q.x*g+uKam.x)+y*(q.y*g*uBoy.y/uBoy.x+uKam.y));
  float px=74.*g*2./uBoy.x;                            // bir noktanın santimetre karşılığı
  vec3 yerP=K-d*(K.z/d.z),gec=vec3(1),ek=vec3(0),c=vec3(0);
  int ilk=uNes[0].y<uNes[1].y?0:1,ben=-1;
  Vur v=Vur(0.,0,vec3(0,0,1));vec3 vo=yerP,vd=d;
  for(int j=0;j<NES;j++){
    int i=NES==1?0:j==0?ilk:1-ilk;sec(i);if(hal.x+hal.y<.5)continue;
    vec3 o=K-vec3(yer,0.);float a,b;
    if(!silindir(o,d,10.,0.,9.25,a,b))continue;
    o+=d*max(a-.01,0.);
#if NES==2
    if(hal.x>1.5||hal.y>1.5){float t;float e=telIz(o,d,px*.75,t);ek+=gec*e*vec3(.070,.0048,.033)*(1.+.8*smoothstep(3.,9.,(o+d*min(t,99.)).z));gec*=1.-e;}
    if(kes>.05&&kes<9.1){vec3 kp=o+d*((kes-o.z)/d.z);float kr=kes<1.8?5.76:kesit(0,(kes-.42)/8.8).x;ek+=gec*smoothstep(.11,.02,abs(length(kp.xy)-kr));}
#endif
    if(durum(.6)<.5||durum(.6)>1.5)continue;
    bool gir=false;vec3 q=o,e=d;Vur w;
    for(int k=0;k<2;k++){
      w=opak(q,e);
      if(k==1||!silindir(q-vec3(0,0,.42),e,2.80,0.,8.77,a,b)||a>w.t)break;
      gir=bardak(q,e,gec,ek);if(!gir)break;q+=e*.01;
    }
    if(gir||w.ne>0){v=w;vo=q;vd=e;ben=i;break;}
  }
  if(v.t>1e8)c=cevre(vo,vd);
  else if(max(gec.r,max(gec.g,gec.b))>.002){
    vec3 p=vo+vd*v.t,g=vec3(0);if(ben>=0){sec(ben);g=vec3(yer,0.);}
    vec3 n=yuzN(p,v),is=gunes(p+g+n*(v.ne==0?0.:.06),v.ne==0);
    if(ben>=0)sec(ben);
    c=opakRenk(vo,vd,v,n,is);
  }
  c=ek+gec*c;
  renk=vec4(srgb(ton(c)),1.);
}`;

  function kur(kanvas, desen) {
    const gl = kanvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    if (!gl) return null;
    const model = JSON.parse(MODEL), par = gl.getExtension('KHR_parallel_shader_compile');
    const prog = fs => {
      const p = gl.createProgram();
      for (const [t, k] of [[gl.VERTEX_SHADER, TEPE], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); gl.attachShader(p, s); p['s' + t] = s; }
      gl.bindAttribLocation(p, 0, 'k');
      gl.linkProgram(p);
      return p;
    };
    /* Önce tek bardak derlenir ve ekrana gelir; tel kafesli, iki bardaklı uzun sürümü arkadan hazırlanır */
    const karis = prog(KARIS), bas = prog(BAS), u = {};
    let ciz = prog(CIZ(1));
    const hazir = async () => {
      while (par && !gl.isContextLost() && !gl.getProgramParameter(ciz, par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 25));
      if (gl.isContextLost() || ![ciz, karis, bas].every(p => gl.getProgramParameter(p, gl.LINK_STATUS))) throw new Error(gl.getProgramInfoLog(ciz) + gl.getShaderInfoLog(ciz['s' + gl.FRAGMENT_SHADER]) || 'gölgelendirici');
      for (const p of [ciz, karis, bas]) for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const a = gl.getActiveUniform(p, i).name; (u[a] ??= new Map()).set(p, gl.getUniformLocation(p, a)); }
      gl.useProgram(ciz);
      gl.uniform1i(Y('P', ciz), 0); gl.uniform1i(Y('D', ciz), 1);
      const m = (ad, l) => { gl.uniformMatrix3fv(Y(ad + 'R' + (ad === 'uSek' ? l[1] : ''), ciz), false, l[0].slice(0, 9)); gl.uniform3fv(Y(ad + 'T' + (ad === 'uSek' ? l[1] : ''), ciz), l[0].slice(9)); };
      m('uKasik', [model.kasik]); m('uSek', [model.seker[0], '0']); m('uSek', [model.seker[1], '1']);
    };
    let iki = null;
    const ikili = () => iki ??= (async () => { const tek = ciz, p = prog(CIZ(2)); while (par && !gl.isContextLost() && !gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 40)); ciz = p; try { await hazir(); } catch (e) { ciz = tek; throw e; } })();
    const Y = (ad, p) => u[ad]?.get(p) ?? null;
    const doku = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    const tP = doku();
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 256, 3, 0, gl.RGBA, gl.FLOAT, new Float32Array(Uint8Array.from(atob(model.profil), c => c.charCodeAt(0)).buffer));
    gl.activeTexture(gl.TEXTURE1);
    const tD = doku(), an = gl.getExtension('EXT_texture_filter_anisotropic');
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, desen);
    gl.generateMipmap(gl.TEXTURE_2D);
    /* Birikim: durunca kareler üst üste ortalanır, kenarlar pürüzsüzleşir; hareket ederken son iki kare karışır */
    const yarim = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    let hedef = [], net = [], en = 0, boy = 0, W = 0, H = 0, sira = 0, tur = 0, dilim = 0, taze = true;
    const tuval = (e, b, ince) => {
      const t = doku(), f = gl.createFramebuffer();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, ince ? gl.RGBA16F : gl.RGBA8, e, b, 0, gl.RGBA, ince ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { t, f };
    };
    const sil = l => l.forEach(h => { gl.deleteTexture(h.t); gl.deleteFramebuffer(h.f); });
    /* Tuval hep tam boydadır; hareket sırasında sahne o kadar küçük çizilip büyütülür (oran) */
    function boyutla(w, h, oran) {
      const e = Math.max(8, Math.round(w * oran)), b = Math.max(8, Math.round(h * oran));
      gl.activeTexture(gl.TEXTURE2);
      if (w !== W || h !== H) { W = kanvas.width = w; H = kanvas.height = h; sil(net); net = []; }
      if (e !== en || b !== boy) { en = e; boy = b; sil(hedef); hedef = [tuval(e, b), tuval(e, b, yarim), tuval(e, b, yarim)]; sira = 0; taze = true; }
      tur = dilim = 0;
    }
    const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r - .5; };
    let kareNo = 0;
    /* d: { don, su, egim, dalga, zaman, kamera, nesne } ; agirlik: yeni karenin payı (1 = eskisini unut) */
    const bagla = (i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); };
    function sahne(d, f, w, h, no) {
      gl.viewport(0, 0, w, h);
      bagla(0, tP); bagla(1, tD);
      gl.useProgram(ciz);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.uniform2f(Y('uBoy', ciz), w, h);
      gl.uniform2f(Y('uTit', ciz), halton(no % 16 + 1, 2), halton(no % 16 + 1, 3));
      gl.uniform4f(Y('uKam', ciz), d.kamera[0], d.kamera[1], d.kamera[2], Math.max(0, Math.log2(1024 / 11.52 * 74 * 2 * 18 / 95 / d.kamera[2] / w)));
      gl.uniform1f(Y('uSu', ciz), .98 + 6.77 * Math.max(0, d.su));
      gl.uniform1f(Y('uZaman', ciz), d.zaman % 100);
      gl.uniform3f(Y('uDalga', ciz), d.egim[0], d.egim[1], d.dalga);
      gl.uniform4fv(Y('uNes[0]', ciz), d.nesne.flatMap(o => [o.x, o.y, o.don, o.kes]));
      gl.uniform2fv(Y('uHal[0]', ciz), d.nesne.flatMap(o => [o.alt, o.ust]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function karistir(eski, yeni, taze, w, h, agirlik) {
      gl.viewport(0, 0, w, h);
      gl.useProgram(karis);
      gl.bindFramebuffer(gl.FRAMEBUFFER, yeni.f);
      bagla(2, eski.t); bagla(3, taze.t);
      gl.uniform1i(Y('A', karis), 2); gl.uniform1i(Y('B', karis), 3); gl.uniform1f(Y('w', karis), agirlik);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function goster(h) {
      gl.viewport(0, 0, W, H);
      gl.useProgram(bas);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      bagla(2, h.t);
      gl.uniform1i(Y('A', bas), 2);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function cizKare(d, agirlik) {
      tur = dilim = 0;
      sahne(d, hedef[0].f, en, boy, kareNo++);
      const yeni = hedef[2 - sira];
      karistir(hedef[1 + sira], yeni, hedef[0], en, boy, taze ? 1 : agirlik);      // yeni tuvalde karışacak eski kare yok
      taze = false;
      sira = 1 - sira;
      goster(yeni);
    }
    /* Durunca netleş: tam boyda, telefonu yormadan dilim dilim. Bitince true. */
    function netlestir(d, dilimSayisi) {
      if (!net.length) { gl.activeTexture(gl.TEXTURE2); net = [tuval(W, H), tuval(W, H, yarim), tuval(W, H, yarim)]; }
      const y0 = Math.floor(H * dilim / dilimSayisi), y1 = Math.floor(H * (dilim + 1) / dilimSayisi);
      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(0, y0, W, y1 - y0);
      sahne(d, net[0].f, W, H, tur * 4 + 1);
      gl.disable(gl.SCISSOR_TEST);
      if (++dilim >= dilimSayisi) {
        dilim = 0;
        karistir(net[1 + tur % 2], net[2 - tur % 2], net[0], W, H, 1 / (tur + 1));
        tur++;
      }
      goster(tur ? net[1 + tur % 2] : hedef[1 + sira]);
      return tur >= 4;
    }
    return { hazir, ikili, boyutla, cizKare, netlestir, gl };
  }

  const ARA = 15.2;      // iki bardağın arası: kaşığın ucu öbür tabağa değmesin
  /* ---- Hareket: dönme, çayın çalkalanması, kopya çıkma ---- */
  const kis = (v, a, b) => Math.max(a, Math.min(b, v)), yum = p => p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
  const UZAK = 74.24, ACI = 18 / 95;                                 // kamera: kur() içindeki gölgelendiriciyle aynı
  const ac = window.bardak3b = async function (kanvas, desen, { su: su0, vazgec }) {
    const m = kur(kanvas, desen);
    if (!m) return null;
    await m.hazir();
    const TAM = 99, d = { su: su0, egim: [0, 0], dalga: 0, zaman: 0, kamera: [0, 0, 1], nesne: [{ x: 0, y: 0, don: 0, kes: TAM, alt: 1, ust: 1 }, { x: 0, y: 0, don: 0, kes: TAM, alt: 0, ust: 0 }] };
    const [asil, kopya] = d.nesne;
    let hiz = 0, ex = 0, ey = 0, vx = 0, vy = 0, tutuyor = false, cekHiz = 0, donme = 0;
    let acik = true, donuyor = false, son = 0, duran = 0, kapali = false;
    let eg = null, egX = 0, egY = 0, egDon = 0;
    const isler = new Set();                                         // süren geçişler
    const gecis = (sure, f) => new Promise(ol => { const i = { t: 0, sure, f, ol }; isler.add(i); uyan(); });

    /* Çözünürlük telefona göre. Ölçü, 14 karenin ortancası: tek tük takılma sayılmaz.
       Küçülmek işe yaramazsa (ekran zaten 30 kare/sn veriyorsa ya da telefon o an başka işteyse) geri alınır.
       İşler düzelince basamak basamak büyür; iki kez tutmazsa orada kalır, netlik ileri geri zıplamaz. */
    let olcek = 1, alt = .5, isin = 0, kotu = 0, iyi = 0, tutmadi = 0, kabul = 0, deneme = null, sureler = [];
    function boyutla() {
      const r = kanvas.getBoundingClientRect();
      if (!r.width) return;
      const o = Math.min(Math.max(devicePixelRatio || 1, 1.5), 2, Math.sqrt((r.width < 900 ? 1.05e6 : 1.7e6) / (r.width * r.height)));
      alt = Math.min(1, 1 / o);                                      // hareket ederken de her CSS pikseline en az bir nokta
      olcek = kis(olcek, alt, 1);
      m.boyutla(Math.round(r.width * o), Math.round(r.height * o), olcek);
    }
    function olcekle(v) { olcek = v; boyutla(); isin = 0; sureler = []; }
    function olc(dt) {
      if (isin++ < 4 || dt > 2) return;
      sureler.push(dt);
      if (sureler.length < 14 && (sureler.length < 5 || sureler.reduce((a, b) => a + b) < .7)) return;
      const ort = sureler.sort((a, b) => a - b)[sureler.length >> 1], onceki = deneme;
      sureler = []; deneme = null;
      if (ort > .055) { if (++kotu > 3) return birak3b(); } else kotu = 0;      // en az iki saniye boyunca 18 kare/sn altı: 3B bırakılır
      if (ort < kabul * .8) kabul = 0;
      const yavas = ort > Math.max(.024, kabul * 1.25);
      if (onceki?.kuculdu && ort > onceki.ort * .85) { kabul = ort; iyi = 0; return olcekle(onceki.olcek); }
      if (onceki && !onceki.kuculdu && yavas) { tutmadi++; iyi = 0; return olcekle(onceki.olcek); }
      if (yavas) {
        iyi = 0;
        if (olcek > alt) { deneme = { kuculdu: true, olcek, ort }; olcekle(Math.max(alt, olcek * .62)); }
      } else if (olcek < 1 && tutmadi < 2 && ++iyi >= 2 + tutmadi * 6) {
        iyi = 0;
        deneme = { olcek };
        olcekle(Math.min(1, olcek * 1.25));
      }
    }
    function birak3b() {
      if (kapali) return;
      kapali = true;
      isler.forEach(i => i.ol());
      removeEventListener('deviceorientation', egildi);
      vazgec();
    }
    kanvas.addEventListener('webglcontextlost', birak3b);

    function adim(t) {
      donuyor = false;
      if (kapali || !acik) return;
      const gercek = son ? (t - son) / 1000 : 1 / 60, dt = kis(gercek, .001, .04);
      if (son) olc(gercek);
      son = t;
      if (kapali) return;
      const oncekiX = asil.x, oncekiHiz = hiz;
      for (const i of [...isler]) { i.t += dt; const p = Math.min(1, i.t / i.sure); i.f(p); if (p === 1) { isler.delete(i); i.ol(); } }
      if (tutuyor) { hiz += (cekHiz - hiz) * Math.min(1, dt * 16); cekHiz *= Math.exp(-dt * 14); } else hiz *= Math.exp(-dt * 1.5) * Math.exp(-dt * 5 * kis(1 - Math.abs(hiz) / .9, 0, 1));
      if (!tutuyor) donme += hiz * dt;
      /* Çalkalanma: iki yaylı bir eğim; dönüşün değişmesi ve bardağın kayması onu iter */
      for (let k = 0; k < 2; k++) {
        const h = dt / 2, it = kis((hiz - oncekiHiz) / dt, -60, 60) * .16, kay = kis((asil.x - oncekiX) / dt, -40, 40);
        vx += (-150 * (ex - egX) - 2.4 * vx + it - kay * .10) * h;
        vy += (-150 * (ey - egY) - 2.4 * vy + it * .45) * h;
        ex += vx * h; ey += vy * h;
      }
      const b = Math.hypot(ex, ey), s = b > .13 ? .13 / b : 1;
      if (s < 1) { ex *= s; ey *= s; vx *= .8; vy *= .8; }
      d.egim[0] = ex; d.egim[1] = ey;
      d.dalga *= Math.exp(-dt * 1.7);
      d.zaman += dt;
      asil.don = kopya.don = donme + egDon;
      const canli = isler.size || tutuyor || Math.abs(hiz) > .004 || Math.abs(vx) + Math.abs(vy) > .004 || Math.abs(ex - egX) + Math.abs(ey - egY) > .0015 || d.dalga > .0015 || (eg && eg.taze > t - 400);
      let bitti = false;
      if (canli) { duran = 0; m.cizKare(d, kis(.62 + (Math.abs(hiz) + Math.abs(vx)) * .14, .62, 1));      /* hızlıyken eski kare karışmaz, iz bırakır */ } else { hiz = vx = vy = 0; ex = egX; ey = egY; d.dalga = 0;
        if (olcek === 1) { m.cizKare(d, 1 / (++duran + 1)); bitti = duran >= 20; }
        else if (duran < 3) { duran++; m.cizKare(d, 1 / (duran + 1)); }
        else bitti = m.netlestir(d, kis(Math.ceil(sure * 6.25 / 8), 1, 48));
      }
      if (!bitti) sonraki(); else { son = 0; isin = 0; sureler = []; }      // durunca çizim de durur
    }
    const uyan = () => { duran = 0; sonraki(); };
    function sonraki() {
      if (donuyor || !acik || kapali) return;
      donuyor = true;
      requestAnimationFrame(adim);
    }
    /* Telefonu eğme: ilk okuma düz sayılır, çay yere paralel kalır */
    let ilk = null;
    function egildi(o) {
      if (o.gamma === null) return;
      const dik = (screen.orientation?.angle ?? 0) % 180 === 0, g = dik ? o.gamma : o.beta, b = dik ? o.beta : o.gamma;
      ilk ??= [g, b];
      ilk[0] += (g - ilk[0]) * .004; ilk[1] += (b - ilk[1]) * .004;
      const x = kis(g - ilk[0], -28, 28), y = kis(b - ilk[1], -28, 28);
      if (Math.abs(-x * .0042 - egX) + Math.abs(y * .0034 - egY) < .0012) return;
      egX = -x * .0042; egY = y * .0034; egDon = x * .016;
      eg = { taze: performance.now() };
      uyan();
    }
    const cerceve = (x, qx, yv, qy, z) => { const e = kanvas.height / kanvas.width; return [(x + 3.9) / UZAK - qx * ACI / z, yv / UZAK - qy * ACI * e / z, z]; };
    const kameraya = (hedef, sure) => { const b = [...d.kamera]; return gecis(sure, p => { const e = yum(p); d.kamera = b.map((v, i) => v + (hedef[i] - v) * e); }); };
    const kes = (n, bas, son, sure) => gecis(sure, p => { n.alt = 1; n.ust = 2; n.kes = bas + (son - bas) * (p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2); });
    const bekle = ms => gecis(ms / 1000, () => {});

    /* Ekrana gelmeden önce hız ölçümü: küçük boyda iki kare. Yetişemeyecek cihazda 3B hiç açılmaz. */
    olcek = 0; boyutla();
    const nokta = new Uint8Array(4), bitir = () => m.gl.readPixels(0, 0, 1, 1, m.gl.RGBA, m.gl.UNSIGNED_BYTE, nokta);
    m.cizKare(d, 1); bitir();
    let sure = 1e3;                                                  // üç denemenin en kısası: anlık takılma yavaş cihaz sayılmasın
    for (let i = 0; i < 3; i++) { const t0 = performance.now(); m.cizKare(d, 1); bitir(); sure = Math.min(sure, performance.now() - t0); }
    if (sure > 45) { kapali = true; m.gl.getExtension('WEBGL_lose_context')?.loseContext(); return null; }
    olcek = alt * Math.sqrt(13 / Math.max(sure, .1));
    boyutla();
    let boy;
    addEventListener('resize', () => { clearTimeout(boy); boy = setTimeout(() => { if (!kapali) { boyutla(); uyan(); } }, 160); });
    /* İlk kareleri ekrana koymadan çiz: açılırken titremesin */
    for (let i = 0; i < 6; i++) m.cizKare(d, 1 / (i + 1));

    setTimeout(() => { if (!kapali) m.ikili().catch(birak3b); }, 700);

    return {
      su(v) { if (Math.abs(v - d.su) > 1e-4) { d.su = v; uyan(); } },
      gorunur(v) { acik = v; if (v) { son = 0; isin = 0; sureler = []; uyan(); } },
      selam() {                                                      // tam bir tur atıp duran çizimin açısında durur
        let a = 4, b = 20;
        for (let k = 0; k < 20; k++) { let h = (a + b) / 2, y = 0; const w = h; while (h > .004) { h *= Math.exp(-1.5 / 60) * (h < .25 ? Math.exp(-5 / 60) : 1); y += h / 60; } y < 2 * Math.PI ? a = w : b = w; }
        hiz = a; d.dalga = .05; uyan();
      },
      yudum() { hiz += 1.7; d.dalga = .07; uyan(); },
      firlat() { hiz += hiz < 0 ? -6 : 6; d.dalga = .06; uyan(); },
      tut() { tutuyor = true; cekHiz = 0; uyan(); },
      cek(pay) { const a = pay * 9; donme += a; cekHiz = kis(a * 60, -16, 16) * .5 + cekHiz * .5; uyan(); },
      bak(px) { hiz = kis(hiz + kis(px, -20, 20) * .012, -2.2, 2.2); uyan(); },
      birak() { tutuyor = false; uyan(); },
      egme() {
        if (eg || !window.DeviceOrientationEvent) return;
        eg = { taze: 0 };
        const ekle = () => addEventListener('deviceorientation', egildi);
        if (DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().then(c => c === 'granted' && ekle()).catch(() => {}); else ekle();
      },
      gonder: () => gecis(.55, p => { asil.x = 26 * p * p; }),
      getir() { gecis(.95, p => { asil.x = 24 * (1 - p) ** 3; }); },
      async kopya(var_, y) {
        if (var_) {
          hiz += 5;                                                  // uzun gölgelendirici derlenirken bardak dönmeye başlar
          uyan();
          await m.ikili();
          const r = kanvas.getBoundingClientRect(), en = y.sag - y.sol, boy = y.alt - y.ust, birim = r.width / 2 / (UZAK * ACI);
          const z = kis(Math.min(en / ((ARA + 12.4) * birim), boy / (12.4 * birim)), .42, 1), ort = (y.sol + y.sag) / 2;
          const kam = cerceve(-ARA / 2, ort / r.width * 2 - 1, 2.6, 1 - (y.ust + y.alt) / r.height, z);
          await kes(asil, 9.6, 0, .95);
          asil.alt = asil.ust = 2; asil.kes = TAM;
          Object.assign(kopya, { x: 0, alt: 2, ust: 2, kes: TAM });
          hiz += 3;
          kameraya(kam, .95);
          await gecis(.95, p => { kopya.x = -ARA * yum(p); });
          d.dalga = .09;
          kes(kopya, 0, 9.6, 1.15);
          await bekle(140);
          await kes(asil, 0, 9.6, 1.15);
          vx += .9; hiz += 1.5;
          [asil, kopya].forEach(n => { n.alt = n.ust = 1; n.kes = TAM; });
        } else {
          hiz -= 4;
          await kes(kopya, 9.6, 0, .7);
          kopya.alt = kopya.ust = 2; kopya.kes = TAM;
          kameraya([0, 0, 1], .85);
          await gecis(.8, p => { kopya.x = -ARA * (1 - yum(p)); });
          kopya.alt = kopya.ust = 0;
          d.dalga = .08; hiz -= 1.5;
        }
      },
      durum: () => ({ sure, olcek, alt, en: kanvas.width, boy: kanvas.height, donuyor, donme, su: d.su, egim: [...d.egim], kopya: kopya.alt, kamera: [...d.kamera] }),
      _d: d, _ciz: m.cizKare
    };
  };
  ac.cizici = kur;      // çizimi tek kare denemek için
})();
