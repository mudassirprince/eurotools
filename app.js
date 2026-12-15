const $=id=>document.getElementById(id),num=id=>parseFloat($(id).value),show=id=>$(id).style.display='block';
const fmt=(n,d=2)=>n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
const eur=n=>n.toLocaleString('en-GB',{style:'currency',currency:'EUR'});
const R={"Austria":20,"Belgium":21,"Bulgaria":20,"Croatia":25,"Cyprus":19,"Czech Republic":21,"Denmark":25,"Estonia":24,"Finland":25.5,"France":20,"Germany":19,"Greece":24,"Hungary":27,"Ireland":23,"Italy":22,"Latvia":21,"Lithuania":21,"Luxembourg":17,"Malta":18,"Netherlands":21,"Poland":23,"Portugal":23,"Romania":21,"Slovakia":23,"Slovenia":22,"Spain":21,"Sweden":25,"United Kingdom":20,"Switzerland":8.1};
if($('vatCountry')){const s=$('vatCountry');Object.keys(R).forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c+' ('+R[c]+'%)';s.appendChild(o)});s.value='Germany';s.onchange=()=>$('vatRate').value=R[s.value];
$('vatBtn').onclick=()=>{const a=num('vatAmount')||0,r=num('vatRate')||0;let n,t,g;if($('vatMode').value==='add'){n=a;t=a*r/100;g=a+t}else{g=a;n=a/(1+r/100);t=g-n}
$('vatNet').textContent=eur(n);$('vatTax').textContent=eur(t);$('vatGross').textContent=eur(g);show('vatRes')}}
if($('bmiBtn'))$('bmiBtn').onclick=()=>{const h=num('bmiH')/100,w=num('bmiW');if(!h||!w)return;const b=w/(h*h);
$('bmiVal').textContent=b.toFixed(1);$('bmiCat').textContent=b<18.5?'Underweight':b<25?'Normal weight':b<30?'Overweight':'Obese';show('bmiRes')}
let LIVE=null;
if($('curBtn')){fetch('https://open.er-api.com/v6/latest/EUR').then(r=>r.json()).then(d=>{if(d&&d.result==='success')LIVE=d.rates}).catch(()=>{});
$('curBtn').onclick=()=>{const t=$('curTo'),c=t.options[t.selectedIndex].text.split(' ')[0],live=!!(LIVE&&LIVE[c]),r=live?LIVE[c]:parseFloat(t.value),a=num('curAmt')||0;
$('curOut').textContent=fmt(a*r)+' '+c;$('curRate').textContent='1 EUR = '+r.toLocaleString('en-GB',{maximumFractionDigits:4})+' '+c+(live?' (live)':' (approx.)');show('curRes')}}
if($('pcBtn1')){const o=(b,f)=>$(b).onclick=()=>{f();};
o('pcBtn1',()=>{$('pcOut1').textContent=fmt(num('pcA1')/100*num('pcB1'));show('pcRes1')});
o('pcBtn2',()=>{$('pcOut2').textContent=fmt(num('pcA2')/num('pcB2')*100)+'%';show('pcRes2')});
o('pcBtn3',()=>{const f=num('pcA3'),t=num('pcB3'),c=(t-f)/Math.abs(f)*100;$('pcOut3').textContent=(c>0?'+':'')+fmt(c)+'%';show('pcRes3')})}
if($('ageBtn'))$('ageBtn').onclick=()=>{const d=new Date($('ageDob').value),n=new Date();if(isNaN(d)||d>n)return;let y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth(),dd=n.getDate()-d.getDate();
if(dd<0){m--;dd+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}
$('ageOut').textContent=y+' years, '+m+' months, '+dd+' days';$('ageDays').textContent=fmt(Math.floor((n-d)/864e5),0)+' days';show('ageRes')}
(function(){let c=null;try{c=localStorage.getItem('consent')}catch(e){}if(c)return;const b=$('ck');if(!b)return;b.style.display='flex';
const set=v=>{try{localStorage.setItem('consent',v)}catch(e){}b.style.display='none'};$('ckOk').onclick=()=>set('all');$('ckNo').onclick=()=>set('necessary')})();

function est(x){x=Math.floor(x);if(x<=12348)return 0;if(x<=17799){const y=(x-12348)/1e4;return Math.floor((914.51*y+1400)*y)}
if(x<=69878){const z=(x-17799)/1e4;return Math.floor((173.1*z+2397)*z+1034.87)}if(x<=277825)return Math.floor(.42*x-11135.63);return Math.floor(.45*x-19470.38)}
if($('salBtn'))$('salBtn').onclick=()=>{const g=num('salG')||0,j=$('salS').value==='joint',p=Math.min(g,101400),h=Math.min(g,69750);
const soc=p*(.093+.013)+h*(.073+.0145+.018),zve=Math.max(0,g-soc-1230-36),tax=j?2*est(zve/2):est(zve),th=j?40700:20350,
soli=tax>th?Math.min(.055*tax,.119*(tax-th)):0,net=Math.max(0,g-soc-tax-soli);
$('salTax').textContent=eur(tax);$('salSoli').textContent=eur(soli);$('salSoc').textContent=eur(soc);$('salNet').textContent=eur(net);$('salMon').textContent=eur(net/12);show('salRes')}
if($('stBtn'))$('stBtn').onclick=()=>{const a=num('stA')||0,r=num('stR')||0;let n,t,g;if($('stM').value==='add'){n=a;t=a*r/100;g=a+t}else{g=a;n=a/(1+r/100);t=g-n}
$('stN').textContent=fmt(n);$('stT').textContent=fmt(t);$('stG').textContent=fmt(g);show('stRes')}
if($('lnBtn'))$('lnBtn').onclick=()=>{const P=num('lnP'),y=num('lnY'),n=y*12,r=(num('lnR')||0)/1200;if(!P||!n)return;const m=r?P*r/(1-Math.pow(1+r,-n)):P/n;
$('lnM').textContent=fmt(m);$('lnT').textContent=fmt(m*n);$('lnI').textContent=fmt(m*n-P);show('lnRes')}
if($('ciBtn'))$('ciBtn').onclick=()=>{const P=num('ciP')||0,C=num('ciC')||0,y=num('ciY')||0,n=y*12,r=(num('ciR')||0)/1200;
const f=r?P*Math.pow(1+r,n)+C*(Math.pow(1+r,n)-1)/r:P+C*n,c=P+C*n;$('ciF').textContent=fmt(f);$('ciC2').textContent=fmt(c);$('ciI').textContent=fmt(f-c);show('ciRes')}
