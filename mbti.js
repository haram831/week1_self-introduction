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
  const result = mbti.querySelector('.result');

  // 각 섹션 안의 모든 버튼에 이벤트 등록
  mbti.querySelectorAll('.mbti-button').forEach(button => {
    button.addEventListener('click', () => {
      checkAnswer(button.textContent, answer, button, result);
    });
  });
});


function checkAnswer(choice, answer, button, result) {
  button.classList.add('clicked');
  if (choice == answer) {
    result.textContent = answer;   // 정답이면 표시
  } else {
    button.classList.remove('clicked'); // 틀리면 다시 원상복구
  }
}