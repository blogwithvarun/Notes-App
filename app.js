class Note {
  constructor(title, body) {
    this.id = Date.now();
    this.title = title;
    this.body = body;
    this.createdAt = new Date().toLocaleDateString("en-IN");
  }
}

let notes = [];
const overlay = document.querySelector(".modal-overlay");

function addNotes(note) {
  notes.push(note);
  saveNotes(notes);
  renderNotes();
}
function saveNotes(note) {
  localStorage.setItem("notes", JSON.stringify(note));
}
function fetchNotes() {
  const stored = localStorage.getItem("notes");
  notes = stored ? JSON.parse(stored) : [];
}
function createNewNote(note) {
  addNotes(note);
}

function renderNotes() {
  const noteList = document.querySelector(".notes-list");
  noteList.innerHTML = "";
  if (notes.length === 0) {
    noteList.innerHTML = `<p class="empty-state">No notes yet. \nClick + Add New to start!</p>`;
    return;
  }
  notes.forEach((n) => {
    const newDiv = document.createElement("div");

    newDiv.innerHTML = ` <div class="notes">
                <span class="note-title">${n.title}</span>
                <span class="note-body">${n.body}</span>
                <span class="note-body">${n.createdAt}</span>
                
                <div class="note-handler">
                  <button class="note-action" onclick="editNote(${n.id})">edit</button>
                  <button class="note-action" onclick="deleteNote(${n.id})">delete</button>
                </div>
              </div>`;

    noteList.append(newDiv);
  });
}

document.querySelector("#saveBtn").addEventListener("click", () => {
  const noteTitle = document.querySelector("#noteTitle").value.trim();
  const noteBody = document.querySelector("#noteBody").value.trim();
  if (noteTitle === "" && noteBody === "") return;

  if (editingNoteId !== null) {
    notes = notes.map((n) =>
      n.id === editingNoteId ? { ...n, title: noteTitle, body: noteBody } : n,
    );
    editingNoteId = null;
    saveNotes(notes);
    renderNotes();
  } else {
    const newNote = new Note(noteTitle, noteBody);
    createNewNote(newNote);
  }
  closeModal();
});
document.querySelector("#closemodal").addEventListener("click", () => {
  closeModal();
});
function closeModal() {
  overlay.classList.add("hidden");
  document.querySelector("#noteTitle").value = "";
  document.querySelector("#noteBody").value = "";
  editingNoteId = null;
}

document.querySelector("#addBtn").addEventListener("click", () => {
  const overlay = document.querySelector(".modal-overlay");
  overlay.classList.remove("hidden");
});

function deleteNote(id) {
  notes = notes.filter((n) => n.id !== id);
  saveNotes(notes);
  renderNotes();
}
let editingNoteId = null;

function editNote(id) {
  const note = notes.find((n) => n.id === id);
  if (!note) return;
  document.querySelector("#noteTitle").value = note.title;
  document.querySelector("#noteBody").value = note.body;
  editingNoteId = id;
  overlay.classList.remove("hidden");
}

document.querySelector("#searchInput").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query) ||
      n.body.toLowerCase().includes(query),
  );
  renderFilteredNotes(filtered);
});

// Separate render for filtered results
function renderFilteredNotes(filteredNotes) {
  const noteList = document.querySelector(".notes-list");
  noteList.innerHTML = "";

  filteredNotes.forEach((n) => {
    const newDiv = document.createElement("div");

    newDiv.innerHTML = ` <div class="notes">
                <span class="note-title">${n.title}</span>
                <span class="note-body">${n.body}</span>
                <span class="note-body">${n.createdAt}</span>
                
                <div class="note-handler">
                  <button class="note-action" onclick="editNote(${n.id})">edit</button>
                  <button class="note-action" onclick="deleteNote(${n.id})">delete</button>
                </div>
              </div>`;

    noteList.append(newDiv);
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

fetchNotes();
renderNotes();
