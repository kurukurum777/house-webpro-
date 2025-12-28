"use strict";

const list = document.getElementById("list");
const placeInput = document.getElementById("place");
const reasonInput = document.getElementById("reason");

function loadList() {
  fetch("/api/house")
    .then(res => res.json())
    .then(data => {
      list.innerHTML = "";
      data.forEach(h => {
        const li = document.createElement("li");
        li.innerHTML = `
          <a href="detail.html?id=${h.id}">${h.place}</a>
          <button>削除</button>
        `;
        li.querySelector("button").onclick = () => deleteItem(h.id);
        list.appendChild(li);
      });
    });
}

function deleteItem(id) {
  fetch(`/api/house/${id}`, { method: "DELETE" })
    .then(() => loadList());
}

document.getElementById("add").onclick = () => {
  fetch("/api/house", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      place: placeInput.value,
      reason: reasonInput.value
    })
  }).then(() => {
    placeInput.value = "";
    reasonInput.value = "";
    loadList();
  });
};

loadList();
