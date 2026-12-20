(function(){
const chars={
а:[12,'M10 3C7 -4 0 2 1 9Q2 16 10 5L10 0Q8 17 13 9'],
б:[12,'M11 -9C10 -5 1 -10 1 6C1 15 11 14 10 5C9 -2 2 1 1 6'],
в:[11,'M1 7C15 -6 4 -19 1 4C-1 16 10 13 10 7Q10 1 2 5'],
г:[10,'M0 4Q4 -2 7 1C12 5 -4 10 4 12Q7 13 11 9'],
д:[12,'M10 3C5 -5 -2 6 2 11Q5 14 10 4L10 0L10 13C10 30 -5 21 5 16L13 9'],
е:[10,'M1 7C14 3 8 -4 3 2C-3 10 4 16 11 9'],
ё:[10,'M1 7C14 3 8 -4 3 2C-3 10 4 16 11 9M3 -4l0 -1M8 -4v-1'],
ж:[18,'M0 1C5 -2 3 6 9 6Q5 5 1 12M9 0V12M18 0Q14 6 9 6C15 5 13 16 19 9'],
з:[10,'M0 3C5 -4 13 2 4 6C16 6 2 24 0 17Q-1 14 11 10'],
и:[12,'M0 3L2 0Q-1 23 10 3L10 0Q9 17 13 9'],
й:[12,'M0 3L2 0Q-1 23 10 3L10 0Q9 17 13 9M3 -6Q6 -2 10 -6'],
к:[12,'M0 3L2 0L2 12M2 7C8 6 7 -1 11 0M3 6C10 5 7 18 13 9'],
л:[12,'M-1 10Q3 16 6 0C9 1 7 18 13 9'],
м:[16,'M-1 10Q3 15 4 0L8 12L14 0Q13 17 17 9'],
н:[12,'M0 3L2 0V12M2 7L10 5M10 0Q9 17 13 9'],
о:[11,'M8 1C2 -3 -2 9 3 12C9 15 13 2 7 1Q6 5 12 4'],
п:[12,'M0 3L2 0V12C2 4 11 -7 10 6Q9 16 13 9'],
р:[12,'M0 3L2 0V21M2 7C5 -5 14 0 10 9Q6 15 2 10Q7 15 13 9'],
с:[10,'M8 3Q10 -2 5 0C-2 3 0 18 11 9'],
т:[18,'M0 3L2 0V12C2 6 10 -8 9 6L9 12C9 4 17 -6 16 6Q15 16 19 9'],
у:[12,'M0 3L2 0Q-1 21 10 4L10 0L10 13C10 29 -5 22 4 16L13 9'],
ф:[18,'M9 -8V21M9 4C5 -6 -2 5 2 11Q5 14 9 7C14 -7 20 3 16 10Q11 15 9 7'],
х:[11,'M0 2C6 -5 6 18 12 9M10 0Q7 4 1 12'],
ц:[13,'M0 3L2 0Q-1 22 10 3L10 0Q9 13 12 11Q16 10 12 17'],
ч:[12,'M0 3L2 0Q0 11 10 6M10 0Q9 17 13 9'],
ш:[18,'M0 3L2 0Q0 24 9 2L9 0Q7 23 16 2L16 0Q15 17 19 9'],
щ:[19,'M0 3L2 0Q0 24 9 2L9 0Q7 23 16 2L16 0Q15 13 18 11Q21 11 18 17'],
ы:[16,'M0 3L2 0V10C2 16 14 8 8 6Q5 5 2 7M14 0Q13 17 17 9'],
ь:[11,'M0 3L2 0V10C2 16 14 8 8 6Q5 5 2 7M8 10Q10 11 12 9'],
э:[11,'M1 2C10 -6 14 12 5 12Q2 12 1 10M4 6H10'],
ю:[17,'M0 3L2 0V12M2 6H7M14 1C8 -3 4 10 10 12C16 14 19 1 13 1Q13 5 18 4'],
я:[12,'M10 12V1C2 -3 -2 10 10 6C5 5 4 14 0 11'],
А:[18,'M-3 11C2 18 9 -9 13 -9Q13 17 19 9M3 5L16 3'],
Б:[17,'M6 -8Q5 17 0 11C-1 7 12 -3 15 3C18 10 7 15 5 10M0 -4C0 -11 15 -7 18 -10'],
В:[17,'M-1 11Q4 14 5 -7M0 -3C1 -12 23 -11 13 -2Q10 1 5 2C26 -2 12 18 4 10'],
Д:[21,'M0 11C5 13 8 -2 9 -7Q19 -12 17 11M-1 17Q-3 10 5 11H19Q23 11 19 17'],
З:[16,'M1 -4C6 -14 24 -7 8 1C27 0 6 20 1 9Q0 6 3 5'],
И:[19,'M-1 -5Q8 -16 4 2Q1 24 17 -8Q13 17 20 9'],
К:[18,'M0 -5Q9 -16 5 3Q4 13 0 12M5 3C15 1 13 -10 19 -8M6 3C14 0 10 18 19 9'],
Л:[18,'M-3 10C3 20 9 -9 13 -8Q13 17 19 9'],
М:[24,'M-2 10C2 17 6 -4 7 -8L12 12L21 -8Q18 19 25 9'],
Н:[20,'M-1 -5Q7 -14 5 0L3 12M1 4Q0 1 17 0M19 -9Q13 19 21 9'],
О:[18,'M13 -8C4 -11 -4 9 6 12C17 16 23 -12 10 -7'],
П:[20,'M-2 11Q4 15 5 -7M0 -4C2 -11 14 -6 18 -9Q13 18 21 9'],
С:[17,'M13 -2C25 -17 0 -7 2 7Q4 18 17 7'],
Т:[18,'M-1 -3Q0 -9 9 -8Q19 -7 20 -10M10 -8Q10 18 3 11'],
У:[18,'M-1 -4C6 -17 0 6 7 4Q12 4 17 -8C14 16 -1 15 1 9'],
Ч:[18,'M0 -5C7 -17 -2 9 15 0M17 -9Q12 18 19 9'],
Я:[19,'M17 -8Q12 18 19 9M16 -8C3 -13 -3 5 15 1C6 -1 5 17 -1 11'],
' ':[7,''],',':[5,'M2 11Q3 13 0 16'],'.':[5,'M2 11v1'],'!':[6,'M4 -7L2 6M2 11v1'],'—':[19,'M2 6H17'],'-':[9,'M1 6H7'],'…':[14,'M2 11v1M7 11v1M12 11v1']};
function width(s){return [...s].reduce((x,c)=>x+chars[c][0]+1.7,0)}
function script(s,x,y,id=0){let a=[];for(let c of s){let [w,d]=chars[c];if(d)a.push('<path transform="translate('+x.toFixed(1)+' '+(y+.34*Math.sin(++id*1.72)).toFixed(2)+') skewX(-12)" d="'+d+'"/>');x+=w+1.7}return a.join('')}
function title(s){return '<svg viewBox="-8 -14 '+(width(s)+17)+' 40" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-label="'+s+'">'+script(s,0,0)+'</svg>'}
const $=id=>document.getElementById(id),hide=(id,v=true)=>($(id).hidden=v);
const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
$('name').innerHTML='<svg viewBox="-12 -20 219 52" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-label="С Новым годом!"><path stroke-width=".66" d="M12 -3C25 -17 -11 -18 -8 -6C-6 0 2 -5 -1 -7 M-3 20Q9 13 41 20T85 20Q57 28 35 21 M139 20Q168 14 189 19T194 24Q191 23 194 21"/>'+script("С Новым годом!",0,0)+'</svg>' ;
window.prepareLetter=function(text){
let message=text,rows=[],i=0,j=0,offset=0,done=false,paused=true,rate=.5,normal=false,last=0,raf,elapsed=0;
function fill(){
 const box=$('lines'),limit=box.clientWidth/(innerWidth<380?1.06:innerWidth<550?1.16:1.38);
 rows=[];box.replaceChildren();$('plain').replaceChildren();
 const blocks=message.split('\n\n');
 blocks.forEach((p,k)=>{
 let para=document.createElement('p');para.textContent=p;$('plain').append(para);
 let line='',final=k>=blocks.length-3;
 function row(){
 let svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 -12 '+limit+' 39');svg.setAttribute('class',final?'end':'');
 svg.innerHTML=script(line,final?(limit-width(line))/2+2:3,rows.length*5);
 svg.style.visibility='hidden';box.append(svg);rows.push(svg);line=''
 }
 for(let w of p.split(' ')){if(line&&width(line+' '+w)>limit-8)row();line+=(line?' ':'')+w}
 if(line)row();rows[rows.length-1].style.marginBottom='14px'
 })
}
function ready(){
 if(i>=rows.length){finish();return}
 let row=rows[i];for(let p of row.children){p.len=p.getTotalLength();p.style.strokeDasharray=p.len+' '+(p.len+2);p.style.strokeDashoffset=p.len;p.style.visibility="hidden"}row.style.visibility='visible';
 let b=row.getBoundingClientRect();if(b.bottom>innerHeight-172&&b.top<innerHeight+65)scrollBy({top:b.top-innerHeight*.34,behavior:'smooth'})
}
function tick(t){try{drawTick(t)}catch(e){window.plainLetter()}}function drawTick(t){
 if(paused||done)return;
 let budget=Math.min(80,Math.max(0,t-last))*1.12*rate;last=t;
 while(budget>0&&!done){
 let row=rows[i],p=row.children[j];
 if(!p){i++;j=0;offset=0;ready();break}
 p.style.visibility="visible";let step=Math.min(budget,p.len-offset);offset+=step;budget-=step;
 p.style.strokeDashoffset=p.len-offset;
 if(offset>=p.len-.01){p.style.strokeDashoffset=0;j++;offset=0;continue}
 }
 $('progress').style.width=100*i/rows.length+'%';if(!done)raf=requestAnimationFrame(tick)
}
function finish(){
 paused=done=true;cancelAnimationFrame(raf);hide('bottom',false);hide('speed');hide('all');$('pause').textContent='Прочитать сначала';$('progress').style.width='100%';
 for(let row of rows){row.style.visibility='visible';for(let p of row.children)p.removeAttribute('style')}
}function start(){oldWidth=innerWidth;
 cancelAnimationFrame(raf);hide('front');hide('reader',false);scrollTo(0,0);
 normal=done=paused=false;i=j=offset=0;hide('plain');hide('lines',false);hide('bottom');hide('speed',false);hide('all',false);$('pause').textContent='Пауза';$('font').textContent='Обычный шрифт';$('progress').style.width='0';fill();
 if(reduced){finish();return}ready();last=performance.now();raf=requestAnimationFrame(tick)
}$('home').onclick=()=>{paused=true;cancelAnimationFrame(raf);hide('reader');hide('front',false);$('open').disabled=false;$('open').classList.remove('out');scrollTo(0,0)};
$('pause').onclick=()=>{if(done){start();return}paused=!paused;$('pause').textContent=paused?'Продолжить':'Пауза';if(paused)cancelAnimationFrame(raf);else{last=performance.now();raf=requestAnimationFrame(tick)}};
$('speed').onclick=()=>{rate=rate===1?2:rate===2?4:rate===4?.5:1;$('speed').textContent=String(rate).replace('.',',')+'×'};
$('all').onclick=finish;
$('font').onclick=()=>{finish();normal=!normal;hide('lines',normal);hide('plain',!normal);$('font').textContent=normal?'Рукописный шрифт':'Обычный шрифт'};
let oldWidth=innerWidth;
addEventListener('resize',()=>{
 if($('reader').hidden||normal){oldWidth=innerWidth;return}
 if(Math.abs(oldWidth-innerWidth)<=30)return;
 oldWidth=innerWidth;const ratio=scrollY/document.body.scrollHeight;
 if(done){fill();finish();scrollTo(0,ratio*document.body.scrollHeight);return}
 let count=j;for(let n=0;n<i;n++)count+=rows[n].children.length;
 fill();i=0;
 while(i<rows.length&&count>=rows[i].children.length){rows[i].style.visibility='visible';count-=rows[i++].children.length}
 j=count;ready();
 if(!done){for(let n=0;n<j;n++)rows[i].children[n].removeAttribute('style');last=performance.now()}
});
return start;
}
})();