const $nameInput = document.getElementById("nameInput");
const $textInput = document.getElementById("textInput");
const $addButton = document.getElementById("addGuestButton");
const $GuestList = document.getElementById("GuestList");

//footer, nav include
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

// 페이지 로드 시 실행
window.addEventListener("DOMContentLoaded", includeHTML);

// guestbook.js

// DOM 요소 불러오기
const nameInput = document.getElementById("nameInput");
const textInput = document.getElementById("textInput");
const addBtn = document.getElementById("addGuestButton");
const guestList = document.querySelector(".guestList");
const countSpan = document.querySelector("div span"); // "전체 방문객 수" 안의 <span>

// 방문객 수 세기
let count = guestList.querySelectorAll(".guestItem").length;
countSpan.textContent = count;

// 방명록 추가 함수
function addGuest() {
  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  if (!name || !text) {
    alert("이름과 메시지를 모두 입력해주세요!");
    return;
  }

  // 새로운 guestItem 만들기
  const item = document.createElement("div");
  item.className = "guestItem";

  const nameSpan = document.createElement("span");
  nameSpan.className = "guestName";
  nameSpan.textContent = name;

  const textSpan = document.createElement("span");
  textSpan.className = "guestText";
  textSpan.textContent = text;

  item.appendChild(nameSpan);
  item.appendChild(textSpan);

  guestList.appendChild(item);

  // 방문객 수 업데이트
  count++;
  countSpan.textContent = count;

  // 입력창 초기화
  nameInput.value = "";
  textInput.value = "";
  nameInput.focus();
}

// 버튼 클릭 시 실행
addBtn.addEventListener("click", addGuest);

// Enter 키로도 추가 가능하게
[nameInput, textInput].forEach(input => {
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      addGuest();
    }
  });
});


