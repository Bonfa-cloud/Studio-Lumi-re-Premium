
document.querySelectorAll('.reveal').forEach(e=>new IntersectionObserver(x=>x.forEach(i=>i.isIntersecting&&i.target.classList.add('active'))).observe(e));
const c=document.querySelector('.cursor');
document.addEventListener('mousemove',e=>{if(c){c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'}});
const b=document.getElementById('theme');
if(b){b.onclick=()=>document.body.classList.toggle('dark')}
window.addEventListener('scroll',()=>document.querySelectorAll('.gallery img').forEach((i,n)=>i.style.transform=`translateY(${scrollY*(n+1)*0.02}px)`))
