// ───────── algoritmos de la asignatura (puros, comprobados en test/) ─────────
const mat=(r,c,v)=>Array.from({length:r},(_,i)=>Array.from({length:c},(_,j)=>typeof v==='function'?v(i,j):v));
const A={
  edit(u,v){const m=u.length,n=v.length,D=mat(m+1,n+1,(i,j)=>i&&j?0:i+j);for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=u[i-1]===v[j-1]?D[i-1][j-1]:1+Math.min(D[i-1][j-1],D[i-1][j],D[i][j-1]);
    const ops=[];let i=m,j=n;while(i||j){if(i&&j&&u[i-1]===v[j-1]){ops.push({o:'M',a:u[i-1],i,j});i--;j--}else if(i&&j&&D[i][j]===D[i-1][j-1]+1){ops.push({o:'S',a:u[i-1],b:v[j-1],i,j});i--;j--}else if(j&&D[i][j]===D[i][j-1]+1){ops.push({o:'I',b:v[j-1],i,j});j--}else{ops.push({o:'D',a:u[i-1],i,j});i--}}return{D,ops:ops.reverse()}},
  opText:o=>o.o==='M'?`Copiar «${o.a}» (gratis)`:o.o==='S'?`Cambiar «${o.a}» por «${o.b}»`:o.o==='I'?`Añadir «${o.b}»`:`Eliminar «${o.a}»`,
  lcs(x,y){const m=x.length,n=y.length,L=mat(m+1,n+1,0),P=mat(m+1,n+1,'');for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)if(x[i-1]===y[j-1]){L[i][j]=L[i-1][j-1]+1;P[i][j]='D'}else if(L[i-1][j]>=L[i][j-1]){L[i][j]=L[i-1][j];P[i][j]='S'}else{L[i][j]=L[i][j-1];P[i][j]='I'}
    let i=m,j=n,s='';const path=[];while(i&&j){path.push([i,j]);if(P[i][j]==='D'){s=x[i-1]+s;i--;j--}else if(P[i][j]==='S')i--;else j--}return{L,P,s,path}},
  chain(d){const n=d.length-1,Mx=mat(n,n,(i,j)=>i<=j?0:null),F=mat(n,n,()=>null);for(let g=1;g<n;g++)for(let i=0;i+g<n;i++){const j=i+g;Mx[i][j]=1/0;for(let k=i;k<j;k++){const c=Mx[i][k]+Mx[k+1][j]+d[i]*d[k+1]*d[j+1];if(c<Mx[i][j]){Mx[i][j]=c;F[i][j]=k}}}
    const p=(i,j,top)=>{if(i===j)return'M'+i;const k=F[i][j];const s=p(i,k)+'*'+p(k+1,j);return top?s:'('+s+')'};return{M:Mx,F,p:p(0,n-1,true)}},
  chainCost(d,s){let i=0;const t=s.replace(/[\s·×x*]/gi,'');const go=()=>{let a=atom();while(i<t.length&&t[i]!==')'){const b=atom();a={r:a.r,c:b.c,o:a.o+b.o+d[a.r]*d[a.c]*d[b.c]};if(a.c0!==undefined)return null}return a};let ok=true,exp=0;
    const atom=()=>{if(t[i]==='('){i++;const a=go();if(t[i]!==')')ok=false;i++;return a||{r:0,c:0,o:NaN}}const m=/^[MA](\d+)/i.exec(t.slice(i));if(!m){ok=false;i=t.length;return{r:0,c:0,o:NaN}}i+=m[0].length;if(+m[1]!==exp)ok=false;exp++;return{r:+m[1],c:+m[1]+1,o:0}};const r=go();return ok&&r&&exp===d.length-1&&i>=t.length?r.o:NaN},
  knap(W,w,v){const n=w.length,V=mat(n+1,W+1,0);for(let i=1;i<=n;i++)for(let p=0;p<=W;p++)V[i][p]=w[i-1]>p?V[i-1][p]:Math.max(V[i-1][p],V[i-1][p-w[i-1]]+v[i-1]);const set=[];let p=W;for(let i=n;i>0;i--)if(V[i][p]!==V[i-1][p]){set.push(i);p-=w[i-1]}return{V,set:set.reverse()}},
  lis(a){const L=a.map(()=>1),P=a.map(()=>-1);for(let k=0;k<a.length;k++)for(let j=0;j<k;j++)if(a[j]<a[k]&&L[j]+1>L[k]){L[k]=L[j]+1;P[k]=j}let k=L.indexOf(Math.max(...L));const s=[];while(k>=0){s.unshift(k);k=P[k]}return{L,P,s}},
  coins(Tt,cs){const C=[0],P=[-1];for(let t=1;t<=Tt;t++){C[t]=1/0;P[t]=-1;cs.forEach(c=>{if(c<=t&&C[t-c]+1<C[t]){C[t]=C[t-c]+1;P[t]=c}})}const u=[];let t=Tt;while(t>0&&P[t]>0){u.push(P[t]);t-=P[t]}return{C,P,use:u}},
  rio(n,E){const C=[0],P=[-1];for(let j=1;j<n;j++){C[j]=1/0;P[j]=-1;for(const[a,b,c]of E)if(b===j&&C[a]+c<C[j]){C[j]=C[a]+c;P[j]=a}}const r=[];let k=n-1;while(k>=0){r.unshift(k);k=P[k]}return{C,P,r}},
  invest(F){const n=F.length,m=F[0].length,I=mat(n,m,0),K=mat(n,m,0);for(let j=0;j<m;j++){I[0][j]=F[0][j];K[0][j]=j}for(let i=1;i<n;i++)for(let j=0;j<m;j++){I[i][j]=-1;for(let t=0;t<=j;t++)if(I[i-1][j-t]+F[i][t]>I[i][j]){I[i][j]=I[i-1][j-t]+F[i][t];K[i][j]=t}}const x=[];let j=m-1;for(let i=n-1;i>=0;i--){x.unshift(K[i][j]);j-=K[i][j]}return{I,K,x}},
  orden(n){let I=[1],rows=[[1]];for(let k=2;k<=n;k++){const N=[];for(let j=0;j<k;j++)N[j]=(k-j)*((I[j]||0)+(I[j-1]||0));I=N;rows.push(N)}return{rows,total:I.reduce((a,b)=>a+b,0)}},
  bricks(k,n){const T=mat(k+1,n+1,(i,j)=>i===0?(j?1/0:0):j),B=mat(k+1,n+1,1);for(let i=2;i<=k;i++)for(let j=1;j<=n;j++){T[i][j]=1/0;for(let x=1;x<=j;x++){const c=1+Math.max(T[i-1][x-1],T[i][j-x]);if(c<T[i][j]){T[i][j]=c;B[i][j]=x}}}return{T,B}},
  kruskal(n,E){const p=Array.from({length:n+1},(_,i)=>i),f=x=>p[x]===x?x:f(p[x]);const st=[],T=[];const comps=()=>{const m={};for(let i=1;i<=n;i++)(m[f(i)]=m[f(i)]||[]).push(i);return Object.values(m).map(c=>'{'+c.join(',')+'}').join(' ')};let w=0;for(const e of [...E].sort((a,b)=>a[2]-b[2]||a[0]-b[0]||a[1]-b[1])){if(T.length===n-1)break;const a=f(e[0]),b=f(e[1]);if(a!==b){p[a]=b;T.push(e);w+=e[2];st.push({e,ok:true,c:comps(),w})}else st.push({e,ok:false,c:comps(),w})}return{st,T,w}},
  prim(n,E,s=1){const V=new Set([s]),T=[],st=[];let w=0;while(V.size<n){const cut=E.filter(e=>V.has(e[0])!==V.has(e[1])).sort((a,b)=>a[2]-b[2]||a[0]-b[0]||a[1]-b[1]);const e=cut[0];const v=V.has(e[0])?e[1]:e[0];w+=e[2];st.push({cut,e,v,V:[...V],w});V.add(v);T.push(e)}return{T,w,st,order:[...V]}},
  // cadenas
  kmpNext(y){const m=y.length,K=Array(m).fill(-1);let i=0,j=-1;while(i<m-1){while(j>-1&&y[i]!==y[j])j=K[j];i++;j++;K[i]=y[i]===y[j]?K[j]:j}return K},
  delta1(y){const d={};for(let i=0;i<y.length;i++)d[y[i]]=y.length-1-i;return d},
  delta2(y){const m=y.length;return Array.from({length:m},(_,j)=>{for(let s=1;s<=m;s++){let ok=true;for(let k=j+1;k<m&&ok;k++)if(k-s>=0&&y[k-s]!==y[k])ok=false;if(ok&&j-s>=0&&y[j-s]===y[j])ok=false;if(ok)return s}return m})},
  match:{
    naive(x,y){const o=[];for(let p=0;p+y.length<=x.length;p++){let i=0;while(i<y.length&&y[i]===x[p+i])i++;o.push({p,ok:range(0,i),bad:i<y.length?i:-1,shift:1,why:'La fuerza bruta siempre avanza 1.'})}return o},
    kmp(x,y){const K=A.kmpNext(y),o=[];let p=0,i=0;while(p+y.length<=x.length){const from=i;while(i<y.length&&y[i]===x[p+i])i++;if(i===y.length){const b=A.border(y);o.push({p,ok:range(from,i),known:from,bad:-1,shift:y.length-b,why:`Encontrado. La frontera de todo el patrón mide ${b}: avanzo ${y.length}−${b}.`});p+=y.length-b;i=b}else{const s=i-K[i];o.push({p,ok:range(from,i),known:from,bad:i,shift:s,why:`Falla en i=${i}: avanzo i − kmpNext[i] = ${i} − (${K[i]}) = ${s}.`});p+=s;i=Math.max(0,K[i])}}return o},
    bm(x,y){const d1=A.delta1(y),d2=A.delta2(y),m=y.length,o=[];let p=0;while(p+m<=x.length){let i=m-1;while(i>=0&&y[i]===x[p+i])i--;const ok=range(i+1,m).reverse();if(i<0){const s=A.delta2full(y);o.push({p,ok,bad:-1,shift:s,why:`Encontrado. Avanzo ${s} (periodo del patrón).`});p+=s;continue}const c=x[p+i],raw=(c in d1?d1[c]:m)-(m-1-i),s=Math.max(1,raw,d2[i]);o.push({p,ok,bad:i,shift:s,why:`Falla en i=${i} con el carácter «${c}» del texto. Carácter malo: ${c in d1?d1[c]:m} − ${m-1-i} ya comparados = ${raw}. Sufijo bueno: ${d2[i]}. Me quedo con el mayor: ${s}.`});p+=s}return o},
    bmh(x,y){const T=A.bmhT(y),m=y.length,o=[];let p=0;while(p+m<=x.length){let i=m-1;while(i>=0&&y[i]===x[p+i])i--;const c=x[p+m-1],s=T[c]??m;o.push({p,ok:range(i+1,m).reverse(),bad:i,shift:s,why:`Horspool mira siempre el carácter del texto bajo la última posición: «${c}» → avanzo ${s}.`});p+=s}return o}},
  border(y){for(let b=y.length-1;b>0;b--)if(y.slice(0,b)===y.slice(-b))return b;return 0},
  delta2full(y){return y.length-A.border(y)},
  bmhT(y){const d={};for(let i=0;i<y.length-1;i++)d[y[i]]=y.length-1-i;return d},
  soT(y){const m=y.length,T={};for(const c of new Set(y))T[c]=[...y].map(k=>k===c?0:1).reverse().join('');return{T,otros:'1'.repeat(m)}},
  soRun(x,y){const m=y.length,{T,otros}=A.soT(y),mask=(1<<m)-1;let E=mask;const b=v=>v.toString(2).padStart(m,'0');return[...x].map((c,j)=>{const pre=E,sh=(E<<1)&mask,t=parseInt(T[c]||otros,2);E=sh|t;return{j,c,E:b(pre),sh:b(sh),t:b(t),or:b(E),hit:!(E>>(m-1)&1)}})},
  pmm(words){const g=[{}],ch=[''],out=[[]],par=[0],dep=[0];for(const w of words){let s=0;for(const c of w){if(!(c in g[s])){g[s][c]=g.length;g.push({});ch.push(c);out.push([]);par.push(s);dep.push(dep[s]+1)}s=g[s][c]}out[s].push(w)}const f=g.map(()=>0),q=Object.values(g[0]);const tr=[];for(let k=0;k<q.length;k++){const r=q[k];for(const a in g[r]){const s=g[r][a];q.push(s);let e=f[r];const hops=[e];while(e&&!(a in g[e])){e=f[e];hops.push(e)}f[s]=a in g[e]&&g[e][a]!==s?g[e][a]:0;const add=out[f[s]];out[s]=out[s].concat(add);tr.push({s,r,a,hops,f:f[s],add})}}return{g,ch,out,par,dep,f,tr}},
  pmmRun(P,t){let s=0;return[...t].map((c,i)=>{const fails=[];while(s&&!(c in P.g[s])){s=P.f[s];fails.push(s)}s=P.g[s][c]||0;return{i,c,s,fails,out:P.out[s]}})},
  bp(x,y){const m=y.length,n=x.length,cnt=Array(n+m).fill(m),st=[];for(let j=0;j<n;j++){const hit=[];for(let i=0;i<m;i++)if(y[i]===x[j]){const e=j+m-1-i;cnt[e]--;hit.push(e)}st.push({j,hit,cnt:cnt.slice(0,n)})}return{cnt:cnt.slice(0,n),st}},
  // aritmética modular
  expmod(a,t,n){let i=t,r=1,x=a%n;const st=[];while(i>0){const odd=i%2===1,r0=r,x0=x;if(odd)r=r*x%n;x=x*x%n;st.push({i,odd,r0,x0,r,x});i=Math.floor(i/2)}return{r,st}},
  prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},
  mr(a,n){let s=0,t=n-1;while(t%2===0){t/=2;s++}let x=A.expmod(a,t,n).r;const seq=[x];for(let i=1;i<s;i++){x=x*x%n;seq.push(x)}return{s,t,seq,ok:seq[0]===1||seq.includes(n-1)}},
  gcd(a,b){while(b)[a,b]=[b,a%b];return a},inv(k,z){for(let j=1;j<z;j++)if(k*j%z===1)return j;return null},
  mul(a,b){return a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0)))},
  /** Máquina abstracta de MCTS para juegos {moves,play,winner,clone,turn} */
  mcts(G,root,{iters=500,ms=0,c=1.0,rng=Math.random,rollout=null}={}){const mk=(s,m,p)=>({s,m,p,k:[],u:null,N:0,Q:0});const R=mk(root,null,null);const t0=Date.now();let it=0;
    while(ms?Date.now()-t0<ms:it<iters){it++;let n=R;for(;;){if(G.winner(n.s)!=null)break;if(!n.u)n.u=G.moves(n.s).sort(()=>rng()-.5);if(n.u.length){const m=n.u.pop();const ch=mk(G.play(n.s,m),m,n);n.k.push(ch);n=ch;break}if(!n.k.length)break;const L=Math.log(n.N);let b=null,bv=-1/0;for(const k of n.k){const v=k.Q/k.N+2*c*Math.sqrt(L/k.N)*.5;if(v>bv){bv=v;b=k}}n=b}
      const w=rollout?rollout(n.s,rng):(()=>{let s=n.s,g=0;while(G.winner(s)==null&&g++<400){const m=G.moves(s);if(!m.length)break;s=G.play(s,m[Math.floor(rng()*m.length)])}return G.winner(s)})();
      for(let k=n;k;k=k.p){k.N++;if(k.p){if(w===k.p.s.turn)k.Q++;else if(w==null||w===-1)k.Q+=.5}}}
    R.k.sort((a,b)=>b.N-a.N);return{root:R,best:R.k[0],it}},
};
function range(a,b){const o=[];for(let i=a;i<b;i++)o.push(i);return o}
