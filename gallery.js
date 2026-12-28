const stories={
 wager:{post:'2127823768848335069',second:'wager-2.jpg',alt:'Arian holding cards and a glass in front of a red curtain'},
 moon:{post:'2127174876192715100',second:'moon-2.jpg',alt:'Arian smiling behind his phone against a bright blue sky'}
};
const reader=document.querySelector('#reader'), photo=reader.querySelector('img'),full=reader.querySelector('.full');
let current,frames,position;
function showFrame(i){
 position=(i+frames.length)%frames.length;
 const [src,alt]=frames[position];
 photo.alt=alt;photo.src=full.href=src;
 reader.querySelector('#counter').textContent=(position+1)+' / '+frames.length;
}
function route(){
 const key=location.hash.slice(1);
 if(!Object.hasOwn(stories,key)){if(reader.open)reader.close();return}
 const entry=stories[key],album=document.querySelector('.album[href="#'+key+'"]'),cover=album.querySelector('img');
 current=key;
 frames=[[cover.src,cover.alt],[entry.second,entry.alt]];
 reader.querySelector('#storyTitle').textContent=album.querySelector('h3').textContent;
 reader.querySelector('#date').textContent=album.querySelector('time').textContent;
 reader.querySelector('#post').href='https://x.com/yi99880/status/'+entry.post;
 reader.querySelector('.words').replaceChildren(document.getElementById(key).content.cloneNode(true));
 showFrame(0);
 if(!reader.open)reader.showModal();
 reader.scrollTop=0;
}
function dismiss(){
 if(history.state?.album)history.back();
 else{history.replaceState(null,'',location.pathname);route()}
}
document.querySelectorAll('.album').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();history.pushState({album:true},'',a.hash);route();
});
reader.querySelector('.close').onclick=dismiss;
reader.oncancel=e=>{e.preventDefault();dismiss()};
reader.querySelector('#prev').onclick=()=>showFrame(position-1);
reader.querySelector('#next').onclick=()=>showFrame(position+1);
reader.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showFrame(position+(e.key==='ArrowLeft'?-1:1))}
};
let touch,swipe=false;
full.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null;swipe=false},{passive:true});
full.addEventListener('touchend',e=>{
 if(!touch)return;
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
 touch=null;
 if(Math.abs(dx)>38&&Math.abs(dx)>1.4*Math.abs(dy)){swipe=true;showFrame(position+(dx<0?1:-1))}
},{passive:true});
full.onclick=e=>{if(swipe){e.preventDefault();swipe=false}};
window.addEventListener('hashchange',route);
route();
