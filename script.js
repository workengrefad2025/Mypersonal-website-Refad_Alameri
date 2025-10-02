// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
  });
});

// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('open');
    if (navToggle.classList.contains('open')) {
      navToggle.innerHTML = `<i class="fas fa-times"></i>`;
    } else {
      navToggle.innerHTML = `<i class="fas fa-bars"></i>`;
    }
  });
}

// ===== Prefill service name on service-request page =====
function getQueryParam(name){
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}
if(location.pathname.endsWith('service-request.html')){
  const service = getQueryParam('service') || '';
  const input = document.getElementById('service-name');
  if(input) input.value = service;
}

// ===== EmailJS setup =====
(function(){
  const script = document.createElement('script');
  script.src = 'https://cdn.emailjs.com/sdk/3.2.0/email.min.js';
  script.onload = function(){
    if(window.emailjs){
      emailjs.init('YOUR_PUBLIC_KEY'); // استبدل بمفتاح EmailJS
    }
  };
  document.head.appendChild(script);
})();

// ===== Contact form handler =====
document.getElementById('contact-form')?.addEventListener('submit', function(e){
  e.preventDefault();
  if(!window.emailjs){
    alert('Email service not initialized. Check README for EmailJS setup.');
    return;
  }
  emailjs.sendForm('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', this)
    .then(function(){
      alert('✅ Message sent successfully!');
      document.getElementById('contact-form').reset();
    }, function(err){
      console.error(err);
      alert('❌ Failed to send message — check console for details.');
    });
});

// ===== Scroll Animations =====
const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries, observer)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.section, .project-card, .service-card').forEach(el=>{
  observer.observe(el);
});

// ===== Social Icons Bounce Effect =====
const socialIcons = document.querySelectorAll('.social-bar a');
socialIcons.forEach(icon=>{
  icon.addEventListener('mouseenter', ()=>{
    icon.classList.add('icon-bounce');
    setTimeout(()=> icon.classList.remove('icon-bounce'), 600);
  });
});
