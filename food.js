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

document.querySelectorAll('.food-card').forEach(card => {
  const answer = card.dataset.answer; // "like" 또는 "dislike"
  const likeBtn = card.querySelector('.like');
  const dislikeBtn = card.querySelector('.dislike');
  const result = card.querySelector('.result');

  // 버튼 이벤트
  likeBtn.addEventListener('click', () => {
    checkAnswer('like', answer, likeBtn, dislikeBtn, result);
  });

  dislikeBtn.addEventListener('click', () => {
    checkAnswer('dislike', answer, likeBtn, dislikeBtn, result);
  });
});

function checkAnswer(choice, answer, likeBtn, dislikeBtn, result) {
  // 버튼 상태 초기화
  likeBtn.classList.remove('correct', 'wrong');
  dislikeBtn.classList.remove('correct', 'wrong');

  if (choice === answer) {
    result.textContent = "정답!";
    if (choice === 'like') {
      likeBtn.classList.add('likeClicked');
      dislikeBtn.classList.remove('dislikeClicked');
    } else {
      dislikeBtn.classList.add('dislikeClicked');
      likeBtn.classList.remove('likeClicked');
    }
  } else {
    result.textContent = "오답!";
    if (choice === 'like') {
      likeBtn.classList.add('likeClicked');
      dislikeBtn.classList.remove('dislikeClicked');
    } else {
      dislikeBtn.classList.add('dislikeClicked');
      likeBtn.classList.remove('likeClicked');
    }
  }
}
