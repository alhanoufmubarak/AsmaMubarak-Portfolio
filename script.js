// =========================
// script.js
// =========================


// glow effect

const glow = document.querySelector('.cursor-glow');

window.addEventListener('mousemove',(e)=>{

  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';

});


// fade animation

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry)=>{

    if(entry.isIntersecting){

      entry.target.classList.add('active');

    }

  });

},{
  threshold:0.2
});


const hiddenElements = document.querySelectorAll('.fade-up');

hiddenElements.forEach((el)=>
observer.observe(el)
);
