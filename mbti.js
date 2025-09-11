function includeHTML() {
  document.querySelectorAll("[data-include]").forEach(el => {
    const file = el.getAttribute("data-include");
    fetch(file)
      .then(res => res.text())
      .then(data => {
        el.innerHTML = data;
      });
  });
}

window.addEventListener("DOMContentLoaded", includeHTML);

document.querySelectorAll('.mbti-buttons').forEach(mbti => {
  const answer = mbti.dataset.answer;
  const result = mbti.querySelector('.mbtiResult');

  mbti.querySelectorAll('.mbti-button').forEach(button => {
    button.addEventListener('click', () => {
      checkAnswer(button.textContent, answer, button, result);
    });
  });
});


function checkAnswer(choice, answer, button, result) {
  button.classList.add('clicked');
  if (choice == answer) {
    result.textContent = answer;
  } else {
    button.classList.remove('clicked');
  }
}