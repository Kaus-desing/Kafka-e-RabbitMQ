// Smooth scroll
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const id = a.getAttribute('href');
  if (id === '#') return;
  document.querySelector(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}));

// Revela cards ao rolar
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});

// Quiz interativo
const quizButtons = document.querySelectorAll('button.quiz');
const resultBox = document.getElementById('quiz-result');
quizButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const correct = btn.dataset.correct === "true";
    resultBox.style.display = "block";
    if (correct) {
      resultBox.innerHTML = "<strong>✅ Acertou!</strong> Continue a aventura.";
      resultBox.style.color = "#4ade80";
    } else {
      resultBox.innerHTML = "<strong>❌ Errou!</strong> Reveja os conceitos e tente de novo.";
      resultBox.style.color = "#f87171";
    }
  });
});
