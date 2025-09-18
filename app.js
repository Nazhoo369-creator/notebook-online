const addNoteBtn = document.getElementById("addNoteBtn");
const noteText = document.getElementById("noteText");
const notesList = document.getElementById("notesList");

document.addEventListener("DOMContentLoaded", loadNotes);

addNoteBtn.addEventListener("click", () => {
  const text = noteText.value.trim();
  if (text === "") return alert("یادداشت خالی نمیشه داداش 😅");

  addNote(text);
  saveNote(text);
  noteText.value = "";
});

function addNote(text) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text}</span>
    <button onclick="deleteNote(this)">❌</button>
  `;
  notesList.appendChild(li);
}

function deleteNote(btn) {
  const li = btn.parentElement;
  const text = li.querySelector("span").innerText;
  li.remove();
  removeNote(text);
}

function saveNote(text) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(text);
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach(note => addNote(note));
}

function removeNote(text) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes = notes.filter(n => n !== text);
  localStorage.setItem("notes", JSON.stringify(notes));
}