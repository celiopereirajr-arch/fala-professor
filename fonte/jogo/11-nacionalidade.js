// Nacionalidade: em geral a do clube onde aparece primeiro; as exceções vêm em NAC. O ano de nascimento separa homônimos
const NP=NAC.map(l=>l.split('|')),NI=new Map(),PCL={};NP.forEach((q,i)=>q[2].split(',').forEach(x=>x&&NI.set(x,i)));
{const pa={};BASE.forEach(l=>{const a=l.split('|'),i=NP.findIndex(q=>q[1]===a[1]);pa[a[0]]=i;a.slice(5).forEach((t,j)=>t.split(',').forEach(z=>{const k=z.replace(/ \d.*$/,'')+' '+P[j];if(!NI.has(k))NI.set(k,i)}))});NOVOS.forEach(l=>{const q=l.split('|'),k=q[2]+' '+q[3];if(!NI.has(k))NI.set(k,pa[q[1]])})}
COR95[1].forEach(([n,o,b,,q])=>{const k=n+' '+o+b;if(!NI.has(k))NI.set(k,NP.findIndex(z=>z[1]===q))});
const nacI=p=>p.na?NP.findIndex(q=>q[0]===p.na):NI.get(p.n+' '+p.o+(S.y-p.a))??NI.get(p.n+' '+p.o)??-1,pais=p=>NP[nacI(p)]?.[1]||'',flag=p=>{const i=nacI(p);return i<0||!NP[i]?'':`<i class="fg" role="img" aria-label="${NP[i][1]}" title="${NP[i][1]}" style="${bandP(i)}"></i>`},bandP=i=>`background-position:${i%10/9*100}% ${Math.floor(i/10)/Math.floor((NP.length-1)/10)*100}%`;
document.head.insertAdjacentHTML('beforeend',`<style>.fg{display:inline-block;width:20px;height:15px;margin-right:7px;vertical-align:-2px;border-radius:2px;box-shadow:0 0 0 1px #0003;background:url(${BAND}) 0 0/1000% ${100*Math.ceil(NP.length/10)}%}</style>`);
const sac=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
