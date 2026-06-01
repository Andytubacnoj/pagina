
  (function(){
    const dds = Array.from(document.querySelectorAll('nav .dd'));

    function closeAll(except = null){
      dds.forEach(dd => {
        if(dd !== except) dd.classList.remove('is-open');
      });
    }

    dds.forEach(dd => {
      const trigger = dd.querySelector('a.op');
      const menu = dd.querySelector('.dd-menu');
      if(!trigger || !menu) return;

      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      trigger.addEventListener('click', (e) => {

        e.preventDefault();
        const willOpen = !dd.classList.contains('is-open');
        closeAll(dd);
        dd.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });
    });

    document.addEventListener('click', (e) => {
      if(!e.target.closest('nav .dd')) closeAll();
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape') closeAll();
    });

    dds.forEach(dd => {
      const trigger = dd.querySelector('a.op');
      if(!trigger) return;
      dd.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover:hover)').matches) {
          closeAll(dd);
          dd.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
      dd.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover:hover)').matches) {
          dd.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  })();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".main-content, .galeria, .NCPT, .joyas_per")
  .forEach(section => {
    section.classList.add("fade-up");
    observer.observe(section);
  });
  const diamondOverlay = document.getElementById("diamondEaster");
const logo = document.getElementById("logoEaster");
const text = document.getElementById("textEaster");

function showDiamond() {
  diamondOverlay.classList.add("active");

  setTimeout(() => {
    diamondOverlay.classList.remove("active");
  }, 2000);
}

logo.addEventListener("click", showDiamond);
text.addEventListener("click", showDiamond);

diamondOverlay.addEventListener("click", () => {
  diamondOverlay.classList.remove("active");
});
