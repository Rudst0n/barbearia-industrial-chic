const menuToggle = document.querySelector('[data-menu-toggle]');
const navLinks = document.querySelector('[data-nav-links]');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealItems = document.querySelectorAll('.section-reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const quiz = document.querySelector('[data-quiz]');

if (quiz) {
  const steps = Array.from(quiz.querySelectorAll('[data-step]'));
  const buttons = Array.from(quiz.querySelectorAll('[data-answer]'));
  const result = quiz.querySelector('[data-result]');
  const resultTitle = quiz.querySelector('[data-result-title]');
  const resultText = quiz.querySelector('[data-result-text]');
  const resultLink = quiz.querySelector('[data-result-link]');
  const restart = quiz.querySelector('[data-restart]');
  const progressBar = quiz.querySelector('[data-progress-bar]');

  let currentStep = 0;
  let answers = [];

  const recommendations = {
    classico: {
      title: 'Corte clássico com laterais limpas.',
      text: 'Ideal para quem busca elegância discreta, fácil manutenção e um visual que combina com trabalho, rotina e eventos.',
      message: 'Olá, fiz o quiz e quero agendar o corte clássico com laterais limpas.'
    },
    moderno: {
      title: 'Degradê moderno com acabamento alinhado.',
      text: 'Boa escolha para quem quer presença, praticidade e um visual atual sem exagero.',
      message: 'Olá, fiz o quiz e quero agendar o degradê moderno com acabamento alinhado.'
    },
    marcante: {
      title: 'Cabelo e barba com desenho de presença.',
      text: 'Indicado para quem quer um resultado forte, bem finalizado e com personalidade.',
      message: 'Olá, fiz o quiz e quero agendar cabelo e barba com desenho de presença.'
    }
  };

  function showStep(index) {
    steps.forEach((step, stepIndex) => {
      step.classList.toggle('active', stepIndex === index);
    });

    if (progressBar) {
      progressBar.style.width = `${((index + 1) / steps.length) * 100}%`;
    }
  }

  function finishQuiz() {
    steps.forEach((step) => step.classList.remove('active'));

    const preference = answers.includes('marcante') || answers.includes('barba')
      ? 'marcante'
      : answers.includes('moderno') || answers.includes('degrade')
        ? 'moderno'
        : 'classico';

    const selected = recommendations[preference];

    resultTitle.textContent = selected.title;
    resultText.textContent = selected.text;
    resultLink.href = `https://wa.me/5541999999999?text=${encodeURIComponent(selected.message)}`;

    if (progressBar) {
      progressBar.style.width = '100%';
    }

    result.classList.add('active');
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      answers.push(button.dataset.answer);

      if (currentStep < steps.length - 1) {
        currentStep += 1;
        showStep(currentStep);
        return;
      }

      finishQuiz();
    });
  });

  if (restart) {
    restart.addEventListener('click', () => {
      answers = [];
      currentStep = 0;
      result.classList.remove('active');
      showStep(currentStep);
    });
  }

  showStep(currentStep);
}
