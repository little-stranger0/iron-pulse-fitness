// Mobile navigation, scroll effects, pricing selection and demo contact form.
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const backTop = document.getElementById('back-top');

  const closeMenu = () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation menu');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  // Reveal content as it enters the viewport; show everything if unsupported.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('in-view'));
  }

  const updateBackTop = () => backTop.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateBackTop, { passive: true });
  updateBackTop();
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Pricing buttons preselect the plan in the enquiry form.
  document.querySelectorAll('.choose-plan').forEach(button => {
    button.addEventListener('click', () => {
      const interest = document.getElementById('interest');
      interest.value = 'Gym Membership';
      document.getElementById('message').value = `I'm interested in the ${button.dataset.plan} membership. Please share more details.`;
    });
  });

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.className = 'form-feedback';
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    if (!name.value.trim() || name.value.trim().length < 2) {
      feedback.textContent = 'Please enter your name (at least 2 characters).';
      feedback.classList.add('error'); name.focus(); return;
    }
    if (!email.validity.valid || !email.value.trim()) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.classList.add('error'); email.focus(); return;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      feedback.textContent = 'Please add a message of at least 10 characters.';
      feedback.classList.add('error'); message.focus(); return;
    }

    const firstName = name.value.trim().split(/\s+/)[0];
    feedback.textContent = `Thanks, ${firstName}! Your message is ready. This demo form doesn't send data to a server.`;
    feedback.classList.add('success');
    form.reset();
  });
})();
