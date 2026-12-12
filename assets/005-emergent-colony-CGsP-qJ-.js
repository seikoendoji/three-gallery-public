import{W as Ge,S as He,g as Ie,l as Ne,m as ie,D as ye,q as qe,r as Ue,a as Se,k as _e,s as Oe,t as je,c as Xe}from"./three.module-B8suPHNq.js";const et={id:"005-emergent-colony",index:"005",title:"Emergent Colony",description:"粒子同士の関係性から、群体の自己組織化と生命感が生まれる。美しい形を直接作るのではなく、美しい形が生まれるルールを観察し、触れてかき混ぜる作品。",controls:["マウス移動：粒子を柔らかく押しのける","左ドラッグ：群体をかき混ぜる","Shift＋ドラッグ：カメラ回転","5秒放置：カメラが自動で周回","Wildnessスライダー：群体の性格（静穏〜活発）を変える"]},$e=`
  .emergent-colony-canvas { display: block; touch-action: none; cursor: crosshair; }
  .emergent-colony-panel { position: absolute; color: #cfe3e0;
    font-family: system-ui, -apple-system, "Hiragino Sans", sans-serif; left: 20px; top: 18px; z-index: 10; user-select: none; }
  .emergent-colony-panel h1 { font-size: 15px; font-weight: 600; letter-spacing: .08em; margin: 0 0 2px; color: #e8f4f1; }
  .emergent-colony-panel .emergent-colony-sub { font-size: 11px; color: #7d948f; margin: 0 0 14px; letter-spacing: .04em; }
  .emergent-colony-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 12px; }
  .emergent-colony-row label { width: 64px; color: #9db8b2; letter-spacing: .05em; }
  .emergent-colony-row output { width: 34px; font-variant-numeric: tabular-nums; color: #e8f4f1; }
  .emergent-colony-panel input[type="range"] { width: 180px; accent-color: #7fd8c8; }
  .emergent-colony-panel button { background: rgba(127,216,200,.08); color: #cfe3e0; border: 1px solid rgba(127,216,200,.35);
    border-radius: 6px; padding: 4px 14px; font-size: 12px; cursor: pointer; }
  .emergent-colony-panel button:hover { background: rgba(127,216,200,.18); }
  .emergent-colony-stats { font-size: 11px; color: #7d948f; font-variant-numeric: tabular-nums; margin-top: 10px; line-height: 1.7; }
  .emergent-colony-help { position: absolute; color: #7d948f;
    font-family: system-ui, -apple-system, "Hiragino Sans", sans-serif; left: 20px; bottom: 16px; z-index: 10; user-select: none;
    font-size: 11px; line-height: 1.8; letter-spacing: .04em; pointer-events: none; }
  .emergent-colony-help b { color: #9db8b2; font-weight: 600; }
`;function Ce(C){let t=C>>>0;return function(){t|=0,t=t+1831565813|0;let a=Math.imul(t^t>>>15,1|t);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}const _={count:5e3,grid:24,half:3,seed:20261212};function Ke(C){const t=(a,e)=>a+(e-a)*C;return{gradientForce:t(.1,.06),equilibriumDensity:t(11,4.5),noiseAmp:t(.09,.78),noiseScale:t(.85,1.25),noiseSpeed:t(.25,.85),damping:t(1.6,.55),containRadius:t(1.7,2.15),containForce:t(2.6,2.6),centerSpring:t(.22,.16),maxSpeed:t(.4,1.4)}}class Je{count;seed;grid;half;cell;pos;vel;densityAttr;densityGrid;time;constructor(t=_.count,a=_.seed){this.count=t,this.seed=a,this.grid=_.grid,this.half=_.half,this.cell=2*this.half/this.grid,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.densityAttr=new Float32Array(t),this.densityGrid=new Float32Array(this.grid**3),this.time=0,this.reset()}reset(){const t=Ce(this.seed);this.time=0;for(let a=0;a<this.count;a++){let e,o,p,d;do e=t()*2-1,o=t()*2-1,p=t()*2-1,d=e*e+o*o+p*p;while(d>1||d<1e-6);const n=(1.75*Math.cbrt(t())*.55+1.75*.45*Math.sqrt(d))/Math.sqrt(d);this.pos[a*3]=e*n,this.pos[a*3+1]=o*n,this.pos[a*3+2]=p*n,this.vel[a*3]=(t()-.5)*.05,this.vel[a*3+1]=(t()-.5)*.05,this.vel[a*3+2]=(t()-.5)*.05}}cellIndex(t,a,e){const o=this.grid,p=1/this.cell;let d=Math.floor((t+this.half)*p),b=Math.floor((a+this.half)*p),n=Math.floor((e+this.half)*p);return d=d<0?0:d>=o?o-1:d,b=b<0?0:b>=o?o-1:b,n=n<0?0:n>=o?o-1:n,[d,b,n]}step(t,a,e=null){const o=Ke(a),{pos:p,vel:d,count:b,grid:n,densityGrid:w}=this;this.time+=t;const v=this.time;w.fill(0);for(let S=0;S<b;S++){const[m,A,E]=this.cellIndex(p[S*3],p[S*3+1],p[S*3+2]);w[(E*n+A)*n+m]+=1}const F=Math.exp(-o.damping*t),R=o.noiseScale,P=v*o.noiseSpeed;for(let S=0;S<b;S++){const m=S*3,A=p[m],E=p[m+1],W=p[m+2],[G,q,U]=this.cellIndex(A,E,W),me=Math.max(G-1,0),k=Math.min(G+1,n-1),se=Math.max(q-1,0),ae=Math.min(q+1,n-1),re=Math.max(U-1,0),le=Math.min(U+1,n-1),pe=w[(U*n+q)*n+k]-w[(U*n+q)*n+me],ce=w[(U*n+ae)*n+G]-w[(U*n+se)*n+G],ue=w[(le*n+q)*n+G]-w[(re*n+q)*n+G],j=w[(U*n+q)*n+G];this.densityAttr[S]=j;const H=o.equilibriumDensity-j,X=o.gradientForce*Math.tanh(H/o.equilibriumDensity);let $=pe*X,K=ce*X,B=ue*X;$+=o.noiseAmp*Math.sin(E*R+P+Math.sin(W*R*.7-P*.6)),K+=o.noiseAmp*Math.sin(W*R+P*1.13+Math.sin(A*R*.7+P*.5)),B+=o.noiseAmp*Math.sin(A*R-P*.91+Math.sin(E*R*.7+P*.7)),$-=A*o.centerSpring,K-=E*o.centerSpring,B-=W*o.centerSpring;const Z=Math.sqrt(A*A+E*E+W*W);if(Z>o.containRadius&&Z>1e-6){const u=o.containForce*(Z-o.containRadius)/Z;$-=A*u,K-=E*u,B-=W*u}let ne=o.maxSpeed;if(e){const u=A-e.x,Q=E-e.y,te=W-e.z,T=u*u+Q*Q+te*te,y=e.radius;if(T<y*y){const V=Math.sqrt(T),Y=1-V/y,D=Y*Y*(3-2*Y);if(e.push>0&&V>1e-4){const L=e.push*D/V;$+=u*L,K+=Q*L,B+=te*L}if(e.drag>0){const L=e.drag*D;$+=(e.vx-d[m])*L,K+=(e.vy-d[m+1])*L,B+=(e.vz-d[m+2])*L}ne+=e.speedBoost*D}}let J=(d[m]+$*t)*F,I=(d[m+1]+K*t)*F,O=(d[m+2]+B*t)*F;const ee=Math.sqrt(J*J+I*I+O*O);if(ee>ne){const u=ne/ee;J*=u,I*=u,O*=u}d[m]=J,d[m+1]=I,d[m+2]=O,p[m]=A+J*t,p[m+1]=E+I*t,p[m+2]=W+O*t}}stats(){const{pos:t,vel:a,count:e}=this;let o=0,p=0,d=0,b=0,n=0,w=0;for(let v=0;v<e;v++)b+=t[v*3],n+=t[v*3+1],w+=t[v*3+2];b/=e,n/=e,w/=e;for(let v=0;v<e;v++){const F=t[v*3]-b,R=t[v*3+1]-n,P=t[v*3+2]-w,S=Math.sqrt(F*F+R*R+P*P);o+=S,S>p&&(p=S),d+=Math.hypot(a[v*3],a[v*3+1],a[v*3+2])}return{centroid:[b,n,w].map(v=>+v.toFixed(3)),meanR:+(o/e).toFixed(3),maxR:+p.toFixed(3),meanSpeed:+(d/e).toFixed(3)}}}class Qe{steps;index;samples;downTime;upTime;cooldown;constructor(){this.steps=[1,.85,.7,.58,.5],this.index=0,this.samples=[],this.downTime=0,this.upTime=0,this.cooldown=0}get scale(){return this.steps[this.index]}median(){const t=[...this.samples].sort((e,o)=>e-o),a=t.length>>1;return t.length%2?t[a]:(t[a-1]+t[a])/2}push(t){if(!(t>0)||t>100)return!1;this.samples.push(t),this.samples.length>90&&this.samples.shift();const a=Math.min(t,50)/1e3;if(this.cooldown>0)return this.cooldown-=a,this.downTime=0,this.upTime=0,!1;if(this.samples.length<30)return!1;const e=this.median();return e>1e3/45?(this.downTime+=a,this.upTime=0):e<17.5?(this.upTime+=a,this.downTime=0):(this.downTime=0,this.upTime=0),this.downTime>=3&&(this.downTime=0,this.index<this.steps.length-1)?(this.index++,this.afterChange(),!0):this.upTime>=6&&(this.upTime=0,this.index>0)?(this.index--,this.afterChange(),!0):!1}afterChange(){this.samples.length=0,this.downTime=0,this.upTime=0,this.cooldown=2}}function tt(C){const t=C.style.position;getComputedStyle(C).position==="static"&&(C.style.position="relative");const a=document.createElement("style");a.textContent=$e,C.appendChild(a);const e=new Je,o=new Ge({antialias:!0,alpha:!1}),p=Math.min(window.devicePixelRatio||1,2),d=new Qe;o.setPixelRatio(p*d.scale),o.setClearColor(263949,1),o.domElement.className="emergent-colony-canvas",C.appendChild(o.domElement);const b=new He,n=new Ie(42,1,.1,100),w=7.4;let v=0,F=Math.acos(.6/w),R=v,P=F;const S=()=>{n.position.set(w*Math.sin(F)*Math.sin(v),w*Math.cos(F),w*Math.sin(F)*Math.cos(v)),n.lookAt(0,0,0)};S();const m=new Ne,A=new ie(e.pos,3);A.setUsage(ye);const E=new ie(e.densityAttr,1);E.setUsage(ye),m.setAttribute("position",A),m.setAttribute("aDensity",E);const W=new Float32Array(e.count),G=new Float32Array(e.count);{const i=Ce(_.seed^2654435769);for(let r=0;r<e.count;r++){const z=i();let h;z<.58?h=.4:z<.88?h=.75:z<.98?h=1.3:h=2.05,W[r]=h*(.82+i()*.36),G[r]=i()}}m.setAttribute("aSizeClass",new ie(W,1)),m.setAttribute("aTint",new ie(G,1));const q=new Float32Array(e.count).fill(.5),U=new Float32Array(e.count),me=new Float32Array(e.count),k=new Float32Array(e.count);{const i=Ce(_.seed^2246822507);for(let r=0;r<e.count;r++){const z=e.pos[r*3],h=e.pos[r*3+1],s=e.pos[r*3+2],c=Math.min(Math.hypot(z,h,s)/1.9,1)*1.15+i()*.55;me[r]=6/(1+c*2.4)}}const se=new ie(q,1);se.setUsage(ye);const ae=new ie(k,1);ae.setUsage(ye),m.setAttribute("aWild",se),m.setAttribute("aExcite",ae);const re=new qe({transparent:!0,depthWrite:!1,blending:Ue,uniforms:{uPixelRatio:{value:o.getPixelRatio()},uSize:{value:24},uLightDir:{value:new Se(-.45,.65,.62).normalize()}},vertexShader:`
      attribute float aDensity;
      attribute float aSizeClass;
      attribute float aTint;
      attribute float aWild;
      attribute float aExcite;
      varying float vDensity;
      varying float vDepth;
      varying float vTint;
      varying float vWild;
      varying float vExcite;
      varying float vSizeClass;
      varying float vColumn;
      uniform float uPixelRatio;
      uniform float uSize;
      void main() {
        vDensity = aDensity;
        vTint = aTint;
        vWild = aWild;
        vExcite = aExcite;
        vSizeClass = aSizeClass;
        // 光の柱（Y軸まわり）の内側ほど明るく。中心部と縁で明暗差を作る。
        float radial = length(position.xz);
        vColumn = 1.0 - smoothstep(1.15, 2.05, radial);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDepth = -mv.z;
        // サイズ減衰。階級が主、密度はわずかな補助。
        float size = uSize * aSizeClass *
          (0.85 + 0.25 * clamp(aDensity / 10.0, 0.0, 1.0));
        gl_PointSize = max(size * uPixelRatio / max(vDepth, 0.1), 1.5);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying float vDensity;
      varying float vDepth;
      varying float vTint;
      varying float vWild;
      varying float vExcite;
      varying float vSizeClass;
      varying float vColumn;
      uniform vec3 uLightDir;
      void main() {
        // 球体インポスター：スプライト内の位置から球面の法線を偽装する
        vec2 uv = gl_PointCoord * 2.0 - 1.0;
        float r2 = dot(uv, uv);
        if (r2 > 1.0) discard;
        vec3 n = vec3(uv.x, -uv.y, sqrt(1.0 - r2));
        float edge = smoothstep(1.0, 0.88, sqrt(r2));

        // 陰影：柔らかい巻き込みライティング＋リム＋弱いスペキュラ
        float diffuse = pow(clamp(dot(n, uLightDir), 0.0, 1.0) * 0.5 + 0.5, 1.7);
        float rim = pow(1.0 - n.z, 2.6);
        vec3 refl = reflect(-uLightDir, n);
        float spec = pow(max(refl.z, 0.0), 26.0) * 0.35;

        // 色：密度で白へ。Wildness（伝播遅延つき）で青→ミントへ移る。
        // 波として見えるよう、静穏側は青く、活発側は緑に寄せて色差を大きく取る
        float k = clamp(vDensity / 12.0, 0.0, 1.0);
        vec3 calmCol = mix(vec3(0.16, 0.45, 0.78), vec3(0.72, 0.86, 1.00), k);
        vec3 wildCol = mix(vec3(0.04, 0.85, 0.52), vec3(0.55, 1.00, 0.74), k);
        vec3 col = mix(calmCol, wildCol, clamp(vWild, 0.0, 1.0));
        col *= 0.90 + 0.20 * vTint;

        // 干渉の興奮：暖色へ寄せて輝かせる（拡散で広がりながら減衰）
        float ex = clamp(vExcite, 0.0, 1.0);
        col = mix(col, vec3(1.00, 0.72, 0.36), ex * 0.80);

        // 光の柱の内側は明度とリムを強める（endoji評価で少し弱めた）
        float brightness = (0.40 + 0.85 * diffuse) * (0.70 + 0.34 * vColumn);
        col *= brightness;
        col += vec3(0.55, 0.85, 0.82) * rim * (0.08 + 0.16 * vColumn);
        col += spec * (0.35 + 0.45 * vColumn);
        col *= 1.0 + ex * 1.0;

        // 大気：遠い粒子ほど背景の青へ霞み、淡くなる
        float haze = smoothstep(5.2, 11.0, vDepth);
        col = mix(col, vec3(0.04, 0.09, 0.15), haze * 0.55);

        // 塵は淡く、塊は濃く。加算合成の白飛びを抑えるため輝度は控えめに
        float alpha = edge * (0.11 + 0.24 * k) *
          clamp(vSizeClass, 0.42, 1.18) * (1.0 - haze * 0.35);
        gl_FragColor = vec4(col, alpha);
      }
    `}),le=new _e(m,re);le.frustumCulled=!1,le.renderOrder=1,b.add(le);const pe=new Oe(1.35,2,9.5,48,1,!0),ce=new qe({transparent:!0,depthWrite:!1,blending:Ue,side:je,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vWorldY;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldY = wp.y;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying float vWorldY;
      uniform float uTime;
      void main() {
        // 正面を向いた面ほど明るく、輪郭（シルエット）で消える
        float facing = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float core = pow(facing, 1.6);
        // 上下端でフェードし、群体の高さ付近を中心に
        float vertical = smoothstep(0.0, 0.30, vUv.y) *
          smoothstep(1.0, 0.62, vUv.y);
        // ゆっくり流れる淡い縞（大気の揺らぎ）
        float bands = 0.92 + 0.08 * sin(vWorldY * 2.1 - uTime * 0.35);
        float alpha = core * vertical * bands * 0.055;
        gl_FragColor = vec4(vec3(0.45, 0.76, 0.78), alpha);
      }
    `}),ue=new Xe(pe,ce);ue.renderOrder=0,b.add(ue);let j=performance.now();const H=document.createElement("div");H.className="emergent-colony-panel",H.innerHTML=`
    <h1>005｜Emergent Colony</h1>
    <p class="emergent-colony-sub">美しい形ではなく、美しい形が生まれるルールを作る</p>
    <div class="emergent-colony-row">
      <label>Wildness</label>
      <input class="emergent-colony-wildness" type="range" min="0" max="1" step="0.01" value="0.5">
      <output class="emergent-colony-wildness-out">0.50</output>
    </div>
    <div class="emergent-colony-row">
      <label></label>
      <button class="emergent-colony-reset" type="button">Reset</button>
    </div>
    <div class="emergent-colony-stats"></div>
  `,C.appendChild(H);const X=H.querySelector(".emergent-colony-wildness"),$=H.querySelector(".emergent-colony-wildness-out"),K=H.querySelector(".emergent-colony-stats");let B=parseFloat(X.value);const Z=()=>{B=parseFloat(X.value),$.textContent=B.toFixed(2),j=performance.now()};X.addEventListener("input",Z);const ne=()=>{e.reset(),q.fill(B),U.fill(0),k.fill(0)},J=H.querySelector(".emergent-colony-reset");J.addEventListener("click",ne);const I=document.createElement("div");I.className="emergent-colony-help",I.innerHTML="<b>マウス移動</b> 柔らかく押しのける　<b>左ドラッグ</b> かき混ぜる<br><b>Shift＋ドラッグ</b> カメラ回転　<b>5秒放置</b> 自動で周回",C.appendChild(I);const O={radius:1.2,push:1.5,speedBoost:.9},ee={radius:1.35,push:.8,drag:6,speedBoost:1.6},u=o.domElement;let Q=!1,te={x:0,y:0},T=null,y={x:0,y:0,z:0},V=0,Y=null,D=null,L=0;const oe=new Se,ge=new Se,Te=()=>{oe.set(te.x,te.y,.5).unproject(n),oe.sub(n.position).normalize(),n.getWorldDirection(ge);const i=oe.dot(ge);if(Math.abs(i)<1e-6)return null;const r=-n.position.dot(ge)/i;return r<=0?null:{x:n.position.x+oe.x*r,y:n.position.y+oe.y*r,z:n.position.z+oe.z*r}},Ae=i=>{const r=u.getBoundingClientRect();te={x:(i.clientX-r.left)/r.width*2-1,y:-((i.clientY-r.top)/r.height)*2+1}},Ee=i=>{const r=performance.now(),z=D?Math.hypot(i.clientX-D.x,i.clientY-D.y):999;Ae(i),Q=!0,z>2&&(j=r);const h=Te();if(h){if(T&&D){const s=Math.max((r-D.t)/1e3,.004166666666666667),l=(h.x-T.x)/s,c=(h.y-T.y)/s,f=(h.z-T.z)/s,x=.45;y.x+=(l-y.x)*x,y.y+=(c-y.y)*x,y.z+=(f-y.z)*x;const M=Math.hypot(y.x,y.y,y.z),g=3;M>g&&(y.x*=g/M,y.y*=g/M,y.z*=g/M);const de=Math.min(1,.15+M/1.7);V+=(de-V)*.35}T=h}if(Y==="camera"&&D){const s=i.clientX-D.x,l=i.clientY-D.y;R-=s*.005,P-=l*.005;const c=.18,f=Math.PI-.18;P=Math.min(f,Math.max(c,P))}D={x:i.clientX,y:i.clientY,t:r}},Pe=i=>{i.button!==void 0&&i.button!==0||(j=performance.now(),Ae(i),Q=!0,T=Te(),y={x:0,y:0,z:0},Y=i.shiftKey?"camera":"stir",D={x:i.clientX,y:i.clientY,t:performance.now()},u.setPointerCapture?.(i.pointerId))},he=i=>{Y=null,j=performance.now(),u.releasePointerCapture?.(i.pointerId)},De=()=>{Q=!1,V=0};u.addEventListener("pointermove",Ee),u.addEventListener("pointerdown",Pe),u.addEventListener("pointerup",he),u.addEventListener("pointercancel",he),u.addEventListener("pointerleave",De);const fe=()=>{const i=C.clientWidth||window.innerWidth,r=C.clientHeight||window.innerHeight;o.setSize(i,r),n.aspect=i/r,n.updateProjectionMatrix(),re.uniforms.uPixelRatio.value=o.getPixelRatio()},ke=()=>{o.setPixelRatio(p*d.scale),fe()};fe(),window.addEventListener("resize",fe);const N=new Float32Array(_.grid**3),Fe=new Float32Array(_.grid**3);let Be=0;const Re=(i,r,z)=>{const h=_.grid,s=1/e.cell;let l=Math.floor((i+e.half)*s),c=Math.floor((r+e.half)*s),f=Math.floor((z+e.half)*s);return l=l<0?0:l>=h?h-1:l,c=c<0?0:c>=h?h-1:c,f=f<0?0:f>=h?h-1:f,(f*h+c)*h+l},Ve=(i,r,z)=>{if(i<=0)return;for(let s=0;s<e.count;s++){const l=me[s],c=l*l*(B-q[s])-2*l*U[s];U[s]+=c*i,q[s]+=U[s]*i}const h=Math.exp(-i/2.2);for(let s=0;s<e.count;s++)k[s]*=h;if(r){const s=r.radius*1.15,l=(z?4.6:2.8)*i;for(let c=0;c<e.count;c++){const f=e.pos[c*3]-r.x,x=e.pos[c*3+1]-r.y,M=e.pos[c*3+2]-r.z,g=f*f+x*x+M*M;if(g<s*s){const de=1-Math.sqrt(g)/s,Ye=de*de*(3-2*de);k[c]=Math.min(1.2,k[c]+Ye*l)}}}if((Be++&1)===0){const s=_.grid;N.fill(0);for(let l=0;l<e.count;l++){const c=Re(e.pos[l*3],e.pos[l*3+1],e.pos[l*3+2]);k[l]>N[c]&&(N[c]=k[l])}for(let l=0;l<s;l++)for(let c=0;c<s;c++)for(let f=0;f<s;f++){const x=(l*s+c)*s+f;let M=N[x],g=1;f>0&&(M+=N[x-1],g++),f<s-1&&(M+=N[x+1],g++),c>0&&(M+=N[x-s],g++),c<s-1&&(M+=N[x+s],g++),l>0&&(M+=N[x-s*s],g++),l<s-1&&(M+=N[x+s*s],g++),Fe[x]=M/g}for(let l=0;l<e.count;l++){const c=Re(e.pos[l*3],e.pos[l*3+1],e.pos[l*3+2]),f=Fe[c];f>k[l]&&(k[l]+=(f-k[l])*.35)}}se.needsUpdate=!0,ae.needsUpdate=!0},xe=1/60;let we=0,Le=performance.now(),ve=0,ze=60,be=0,Me=0;const We=i=>{we=requestAnimationFrame(We);const r=i-Le;Le=i,r>0&&(ze+=(1e3/r-ze)*.05),d.push(r)&&ke();const z=Math.min(r/1e3,.1),s=(i-j)/1e3>5&&Y===null?1:0,l=s>L?.35:3;L+=(s-L)*Math.min(1,l*z),L>.001&&(R+=.055*L*z);const c=Math.min(1,10*z);v+=(R-v)*c,F+=(P-F)*c,S();const f=Math.exp(-z/.09);y.x*=f,y.y*=f,y.z*=f,V*=Math.exp(-z/.25);let x=null;Q&&T&&Y!=="camera"&&(Y==="stir"?x={x:T.x,y:T.y,z:T.z,radius:ee.radius,push:ee.push,vx:y.x,vy:y.y,vz:y.z,drag:ee.drag,speedBoost:ee.speedBoost}:V>.02&&(x={x:T.x,y:T.y,z:T.z,radius:O.radius,push:O.push*V,vx:0,vy:0,vz:0,drag:0,speedBoost:O.speedBoost*V})),ve+=z;const M=performance.now();let g=0;for(;ve>=xe&&g<4;)e.step(xe,B,x),ve-=xe,g++;g===4&&(ve=0),g>0&&(be+=((performance.now()-M)/g-be)*.1),Ve(z,x,Y==="stir"),ce.uniforms.uTime.value=i/1e3,A.needsUpdate=!0,E.needsUpdate=!0,o.render(b,n),Me+=r,Me>250&&(Me=0,K.textContent=`FPS ${ze.toFixed(0)} ／ sim ${be.toFixed(2)} ms/step ／ 描画 ${Math.round(d.scale*100)}% ／ 粒子 ${e.count.toLocaleString()}`)};return we=requestAnimationFrame(We),function(){cancelAnimationFrame(we),window.removeEventListener("resize",fe),u.removeEventListener("pointermove",Ee),u.removeEventListener("pointerdown",Pe),u.removeEventListener("pointerup",he),u.removeEventListener("pointercancel",he),u.removeEventListener("pointerleave",De),X.removeEventListener("input",Z),J.removeEventListener("click",ne),m.dispose(),re.dispose(),pe.dispose(),ce.dispose(),o.dispose(),o.domElement.remove(),H.remove(),I.remove(),a.remove(),C.style.position=t}}export{tt as default,et as meta,tt as mount};
