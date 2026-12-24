// Number counting animation: 3, 195, 24
document.querySelectorAll('.count').forEach(el=>{
  let target=+el.dataset.target, n=0;
  let timer=setInterval(()=>{
    n+=Math.ceil(target/60);
    if(n>=target){n=target;clearInterval(timer);}
    el.textContent=n+'+';
  },25);
});

// Scroll korle section gula aste aste ashbe
let observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')});
});
document.querySelectorAll('section,.card').forEach(el=>{
  el.classList.add('reveal');observer.observe(el);
});
