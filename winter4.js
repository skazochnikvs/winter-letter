(function(){try{
var $=function(name){return document.getElementById(name)},reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let flakes=[],W,H;
function sky(){
 W=Math.max(1,innerWidth);H=Math.max(1,innerHeight);let seed=87;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let id of ['night','snow']){let el=$(id),scale=Math.min(window.devicePixelRatio||1,1.5);el.width=W*scale;el.height=H*scale;el.getContext('2d').scale(scale,scale)}
 let c=$('night').getContext('2d'),g=c.createLinearGradient(0,0,0,H);
 ['#041524','#0b3346','#24616a','#adc0b3'].forEach((col,i)=>g.addColorStop(i/3,col));c.fillStyle=g;c.fillRect(0,0,W,H);
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 function glow(x,y,r){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffde91ad');g.addColorStop(1,'#ffde9100');dot(x,y,r,g)}
 function poly(a,col){c.beginPath();a.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
 for(let i=0;i<Math.min(800,W*.7);i++){let x=W*rand(),y=rand()*H*.77,r=rand();dot(x,y,r*1.25,'#feefd4aa');if(r>.937){glow(x,y,9);poly([[x-4,y],[x-.6,y-1],[x,y-6],[x+.6,y-1],[x+4,y],[x+.6,y+1],[x,y+6],[x-.6,y+1]],'#ffebb9')}}
const S=Math.min(H,W*1.52),base=H-S*.142-39,unit=Math.min(W*.225,S*.175);
 function mist(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');dot(x,y,r,g)}
 function grad(y,b,a,z){let g=c.createLinearGradient(0,y,0,b);g.addColorStop(0,a);g.addColorStop(1,z);return g}
 function stroke(x,y,u,v,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
 mist(.49*W,base-.12*S,.41*S,'#ffdea84f');
 function fir(x,y,h,col,frost){
 stroke(x,y,x,y-h,h*.019,col);
 for(let k=0;k<15;k++){let f=1-k/15,t=y-h+f*h*.82;
 for(let dir of [-1,1]){
 let dx=dir*h*(.012+f*.186)*(.75+.34*rand()),dy=h*(.042+f*.09);
 poly([[x,t-h*.05],[x+dx,t+dy],[x,t+dy*.82]],col);
 for(let j=0;j<8;j++){let q=j/8,xx=x+q*dx,yy=t+dy*(1.55*q-.6*q*q),a=dx*(.18+rand()*.16),b=h*(.022+rand()*.037);
 poly([[xx,yy-h*.016],[xx+a,yy+b],[xx-a*.32,yy+b*.8]],col);
 if(frost&&rand()<.75)stroke(xx,yy,xx+a*.65,yy+b*.37,h*(.004+rand()*.012),frost)
 }}}}
 function drift(y,amp,phase,a,b){
 let edge=x=>y+amp*(Math.sin(x/S*6+phase)+.36*Math.sin(x/S*12+phase));
 let p=[[0,H]];for(let x=0;x<W+6;x+=5)p.push([x,edge(x)]);p.push([W,H]);poly(p,grad(y-amp,y+amp*3,a,b));return edge
 }
 for(let l=0;l<3;l++){let col=['#497888','#305e70','#163e51'][l],edge=drift(base-S*(.11-.046*l),S*.035,l*2,col,col);
 for(let x=-10;x<W+12;x+=S*(.005+rand()*.013)){let y=edge(x)+S*.019,h=S*(.045+rand()*.094+.025*l);
 poly([[x-h*.19,y],[x,y-h],[x+h*.19,y]],col);
 for(let j=0;j<8;j++){let f=(j+1)/9;poly([[x,y-h+h*f*.68],[x+h*.22*f,y-h+h*f],[x-h*.21*f,y-h+h*f]],col)}
 }}
 drift(base-S*.035,.015*S,2,'#9fbbc8','#436a82');
 function cabin(x,y,s,flip){
 c.save();c.translate(x,y);c.scale(flip?-s:s,s);
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 for(let i=0;i<15;i++)mist(.23+.23*i/15+.025*Math.sin(i*.48),-.72-i*.027,.06+i*.006,'#d7e8f01c');
 rect(.18,-.74,.092,.35,'#312b32');rect(.16,-.76,.13,.04,'#dcebf0');
 rect(-.46,-.37,.92,.39,'#362931');rect(.05,-.36,.41,.38,'#1c2834');
 poly([[-.47,-.35],[-.21,-.68],[.07,-.35]],'#463132');
 for(let i=0;i<10;i++)rect(-.46,-.34+i*.036,.92,.006,'#f3bf771f');
 poly([[-.55,-.33],[-.21,-.73],[.24,-.73],[.57,-.33],[.12,-.33],[-.21,-.62]],'#1d2834');
 poly([[-.56,-.37],[-.22,-.78],[.24,-.78],[.57,-.37],[.12,-.37],[-.21,-.69]],grad(-.78,-.37,'#edf6ff','#8aaabd'));
 for(let i=0;i<23;i++)dot(.12+i*.02,-.381,.019+rand()*.016,'#bcd3de');
 stroke(-.55,-.365,-.21,-.76,.045,'#f5fbff');stroke(-.21,-.76,.12,-.37,.04,'#e3eff5');
 for(let i=0;i<13;i++)dot(.1+i*.038,-.32+Math.sin(i*.23)*.02,.009,'#ffd181');
 function win(a,b,r){rect(a-r*.65,b-r*.76,r*1.3,r*1.52,'#1a1b29');rect(a-r*.5,b-r*.6,r,r*1.2,grad(b-r*.6,b+r*.6,'#ff9b43','#fffabb'));mist(a,b,r*2.35,'#ff93258c');rect(a-.007,b-r*.6,.014,r*1.2,'#734327');rect(a-r*.5,b-.015,r,.012,'#774124');rect(a-r*.64,b+r*.65,r*1.28,.018,'#c7dce5')}
 win(-.205,-.45,.082);win(-.335,-.167,.112);win(-.095,-.167,.112);win(.26,-.172,.138);
 c.restore();mist(x,y,s*.34,'#ffb45748')
 }
 for(let i=0;i<W/unit*1.9;i++)cabin(i*unit*.56,base-.028*S+rand()*S*.018,unit*(.34+rand()*.25),i%2)
 let ground=drift(base+.019*S,.013*S,1,'#c1d9e3','#65889f');
 for(let x=0;x<W;x+=unit*.65)fir(x,ground(x),unit*(.69+rand()*.72),'#15394b','#95afc29c')
 for(let a of [.235,.78,.49])cabin(W*a,ground(W*a),unit*(a===.49?.6:a===.78?.86:1),a>.5)
 let bank=drift(base+.049*S,.018*S,4,'#e1eff0','#83a8bd');
 for(let dir of [1,-1]){let x=dir===1?0:W;
 for(let i=0;i<3;i++){let a=x+dir*W*(.118-i*.055);fir(a,bank(a)+S*.04*i,S*(.245+i*.119+rand()*.06),'#092b3c','#afcbd9aa')}
 if(W>800)cabin(x+dir*W*.115,bank(x)+S*.067,unit*1.25,dir<0)}
 drift(base+.114*S,.024*S,2,'#e4f2f4','#a0bfd0');
 flakes=Array.from({length:Math.min(190,Math.round(W*.266))},()=>[rand()*W,rand()*H,.62+Math.pow(rand(),1.45)*2.36,rand()*6.28])
}
sky();addEventListener('resize',sky);
const puff=document.createElement('canvas');puff.width=puff.height=48;
const brush=puff.getContext('2d'),halo=brush.createRadialGradient(24,24,0,24,24,24);
['#fffefaee','#fffef5c0','#f5fbff45','#effbff00'].forEach((col,i)=>halo.addColorStop(i/3,col));brush.fillStyle=halo;brush.fillRect(0,0,48,48);
let runStart;
function goat(c,t){
 if($('front').hidden){runStart=undefined;return}
 if(runStart===undefined)runStart=t;
 let scale=Math.min(1.05,Math.max(.54,W/610),H/730),duration=Math.min(9500,5200+W*2.4);
 let u=reduced?.26:((t-runStart)%(duration+5100))/duration;
 if(u>1)return;
 let travel=(W+118*scale)*u,x=travel-59*scale,y=H-62+4*Math.sin(x/86);
 let phase=travel/(scale*102)*Math.PI*2,hop=Math.max(0,Math.sin(phase))**2*9+Math.sin(phase)*2;
 c.save();c.translate(x,y);c.scale(scale,scale);
 function oval(x,y,a,b,col,r=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2);c.fill()}
 function draw(path,col,edge,w=1.3){let p=new Path2D(path);if(col){c.fillStyle=col;c.fill(p)}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(p)}}
 oval(0,0,36-hop*.6,4,'#21456244');
 for(let i=0;i<9;i++){let f=(i*.217+phase/6.283+10)%1;oval(-22-f*40,-Math.sin(f*3.14)*(5+i*1.6),2-f,2-f,'#fffefaac')}
 c.translate(0,-hop);
 const dark='#553833',fur='#fff4dc',shade='#cda37c';
 function leg(front,far){
 let a=front?17:-19,b=phase+(front?0:2.9)+(far?.83:0),s=Math.sin(b),lift=9*Math.max(0,Math.cos(b)),end=a+17*s,knee=a+7*s+(front?4:-5),k=-15-lift*.45;
 let p='M'+a+' -31 Q'+a+' -22 '+knee+' '+k+' L'+end+' '+(-3-lift);
 draw(p,null,dark,7);draw(p,null,far?'#bd895a':'#ffe6c0',5);oval(end,-3-lift,4,3,dark,-s*.55)}
 leg(0,1);leg(1,1);
 c.rotate(.05*Math.cos(phase));
 draw('M-25 -37 Q-41 -37 -40 -54 Q-28 -52 -23 -42Z',fur,dark);
 draw('M-25 -42 C-13 -50 7 -39 15 -47 L26 -63 38 -53 29 -33 Q25 -20 11 -22 Q-2 -18 -18 -23 Q-36 -23 -25 -42Z',fur,dark);
 draw('M-27 -34 Q-12 -20 18 -26 L25 -28 Q17 -17 -14 -23 Q-26 -21 -27 -34',shade);
 leg(0,0);leg(1,0);
 draw('M19 -49 Q4 -56 -6 -49 Q-14 -45 -23 -52 L-20 -44 Q-12 -38 0 -43 Q7 -47 20 -40Z','#b52d36','#87212a');
 draw('M19 -51 Q27 -44 34 -46 L32 -38 Q23 -36 15 -44Z','#e43c36','#882028');
 oval(29,-35,3.8,4.4,'#ffb833');oval(30,-37,1.4,1.4,'#fff7ab');
 c.translate(32,-57);c.rotate(.09*Math.sin(phase+.3));
 for(let d of [-5,3]){c.save();c.translate(d,0);draw('M-3 -8 Q-9 -16 -12 -26 Q1 -19 3 -8Z','#ebb252',dark);c.restore()}
 draw('M-10 -5 Q-11 -15 3 -12 Q10 -11 13 -4 L21 3 Q21 12 9 10 L3 18 2 10 Q-10 8 -10 -5Z',fur,dark);
 draw('M-6 -6 Q-15 -13 -24 -7 Q-18 2 -7 0','#e3b688',dark);
 draw('M-8 -7 Q-10 -14 -2 -13 Q2 -17 7 -12 L10 -8 3 -9 -1 -6 -1 -9',fur);
 oval(6,-3,2.7,3.2,'#271b23');oval(7,-4,1,1,'white');oval(19,3,2.8,2,dark);oval(3,3,3.7,1.9,'#f4af89');
 draw('M12 6 Q15 9 18 7',null,dark,1);c.restore()
}
function snow(t){let c=$('snow').getContext('2d');c.clearRect(0,0,W,H);c.globalAlpha=1;if(typeof Path2D!=='undefined')goat(c,t);
for(let [x,y,r,p] of flakes){let a=x+Math.sin(t/3100+p)*14+Math.sin(t/1650+p)*4,b=(y+t*(.011+r*.012))%(H+20)-10,d=r*2.08;
c.globalAlpha=.7+.22*Math.sin(p+t/1800);c.drawImage(puff,a-d,b-d,2*d,2*d)}
if(!reduced)requestAnimationFrame(snow)}snow(performance.now());
}catch(ignore){}})();