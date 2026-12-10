// Function to set the theme based on user preference
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}
let savedTheme = localStorage.getItem('theme');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  let resolved = prefersDarkScheme ? 'dark' : 'light';
  savedTheme = resolved;
  applyTheme(prefersDarkScheme ? 'dark' : 'light');
}

const togglebtn = document.getElementById('dark-mode-toggle');
if (togglebtn) {
  togglebtn.checked = savedTheme === 'dark';
  togglebtn.addEventListener('change', function () {
    applyTheme(this.checked ? 'dark' : 'light');
  });
} 


//var form = document.querySelector('.pageclip-form')
//const button = form.querySelector('button[type="submit"]')
//Pageclip.form(form, {
//  onSubmit: function (event) {
//      button.innerText = "..."
//      button.setAttribute('disabled', 'true');
//  },
//  onResponse: function (error, response) {
//    button.innerText = "Send"
//    button.removeAttribute('disabled');
//    setTimeout(() => {
//        document.querySelector('#form-success').remove(); 
//    }, 2000);
//  },
//  successTemplate: '<span id="form-success">Thank you!</span>'
//});
//

// Project slideshow — manual prev/next controls
if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-slideshow]').forEach((root) => {
    const slides = Array.from(root.querySelectorAll('.slide'));
    if (!slides.length) return;

    const counter = root.querySelector('.slide-counter');
    const prev = root.querySelector('.slide-prev');
    const next = root.querySelector('.slide-next');

    const pad = (n) => String(n + 1).padStart(2, '0');
    const total = String(slides.length).padStart(2, '0');
    let index = 0;

    const show = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
      if (counter) counter.textContent = `${pad(index)} / ${total}`;
    };

    if (prev) prev.addEventListener('click', () => show(index - 1));
    if (next) next.addEventListener('click', () => show(index + 1));

    show(0);
  });

    const myname =  document.querySelector('.myname')
    const arrowSvg = myname.querySelector('svg')


    let interval;
    const bio = document.querySelector('.bio')
    // children run their own animations; only the box's roll-up should hide it
    bio.addEventListener('animationend', (e) => {
        if (e.target !== bio || !bio.classList.contains('closing')) return
        bio.hidden = true
        bio.classList.remove('closing')
    })
    myname.addEventListener('click', () => {
        if (bio.hidden) bio.hidden = false
        else bio.classList.add('closing')

        arrowSvg.style.visibility='visible'
        arrowSvg.style.transform = !arrowSvg.style.transform  ? 'rotate(180deg)' : null
        clearInterval(interval)
    })

    myname.addEventListener('mouseenter', () => {
        interval = setInterval(() => {
            const visibility = arrowSvg.style.visibility
            arrowSvg.style.visibility= visibility == 'visible'? 'hidden': 'visible'
        }, 350)
    })

    myname.addEventListener('mouseleave', () => {
        arrowSvg.style.visibility='visible'
        clearInterval(interval)

    })
}


// Mark the project row whose panel is showing: the #hash if it names a panel, else the first (matches the CSS).
const rowLinks = document.querySelectorAll('.project-row a');
const markCurrent = () => {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const shown = target?.classList.contains('detail') ? location.hash : rowLinks[0]?.hash;
  rowLinks.forEach((a) => {
    if (a.hash === shown) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
};
window.addEventListener('hashchange', markCurrent);
markCurrent();
