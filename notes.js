
// Select HTML elements

const noteForm = document.getElementById("noteForm");

const noteTitle = document.getElementById("noteTitle");

const noteContent = document.getElementById("noteContent");

const saveNoteBtn = document.getElementById("saveNoteBtn");

const clearBtn = document.getElementById("clearBtn");

const errorMessage = document.getElementById("errorMessage");

const searchInput = document.getElementById("searchInput");

const notesContainer = document.getElementById("notesContainer");

const addBtn = noteForm.querySelector("button[type='submit']");

const noteColor = document.getElementById("noteColor");

// Array to store all notes

let notes = [];
let editingNoteId = null;
console.log(noteForm);
console.log(noteTitle);
console.log(noteContent);
console.log(notesContainer);
console.log(notes);

// Load notes from LocalStorage

function loadNotes() {

    try {

        const storedNotes = localStorage.getItem("notesApp");

        if (storedNotes === null) {
            return [];
        }

        const parsedNotes = JSON.parse(storedNotes);

        if (Array.isArray(parsedNotes)) {
            return parsedNotes;
        }

        return [];

    } catch (error) {

        console.error("Error loading notes:", error);

        return [];
    }
}

// Save notes to LocalStorage

function saveNotes() {

    try {

        localStorage.setItem(
            "notesApp",
            JSON.stringify(notes)
        );

        console.log("Notes saved successfully!");

    } catch (error) {

        console.error("Error saving notes:", error);
    }
}
// Load existing notes when the app starts

notes = loadNotes();
displayNotes();
console.log("Loaded notes:", notes);

 // Generate unique ID for each note

function generateId() {
    return Date.now();
}

function addNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (title === "" || content === "") {
        errorMessage.textContent = "Please enter both title and content!";
        return;
    }

    if (editingNoteId !== null) {

        // Update the existing note
        notes = notes.map(function(note) {
            if (note.id === editingNoteId) {
                return {
                    ...note,
                    title: title,
                    content: content,
                    timestamp: new Date().toLocaleString()
                };
            }

            return note;
        });

        editingNoteId = null;
        addBtn.textContent = "Add Note";

    } else {

        // Create a new note
        const newNote = {
            id: generateId(),
            title: title,
            content: content,
            timestamp: new Date().toLocaleString(),
            color: noteColor.value

        };

        notes.push(newNote);
    }

    saveNotes();
    displayNotes();

    noteForm.reset();
    errorMessage.textContent = "";

    console.log("Notes saved successfully!");
}
function createNoteElement(note) {

    // Create main note card
    const noteCard = document.createElement("article");
    noteCard.classList.add("note-card");
    if (note.color) {
    noteCard.style.backgroundColor = note.color;
}

    // Create note title
    const titleElement = document.createElement("h3");
    titleElement.textContent = note.title;

    // Create note content
    const contentElement = document.createElement("p");
    contentElement.textContent = note.content;

    // Create timestamp
    const timeElement = document.createElement("small");
    timeElement.textContent = note.timestamp;

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-btn");
    deleteButton.type = "button";

    // Store note ID in button
    deleteButton.dataset.id = note.id;
    const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.classList.add("edit-btn");
editButton.type = "button";
editButton.dataset.id = note.id;
    // Add elements to note card
    noteCard.appendChild(titleElement);
    noteCard.appendChild(contentElement);
    noteCard.appendChild(timeElement);
    noteCard.appendChild(editButton);
    noteCard.appendChild(deleteButton);

    return noteCard;
}

function displayNotes() {

    // Clear existing notes
    notesContainer.innerHTML = "";

    // Check if notes array is empty
    if (notes.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No notes yet. Create your first note!";

        emptyMessage.classList.add("empty-message");

        notesContainer.appendChild(emptyMessage);

        return;
    }

    // Display newest notes first
    const sortedNotes = [...notes].reverse();

    // Loop through notes
    sortedNotes.forEach(function(note) {

        const noteCard = createNoteElement(note);

        notesContainer.appendChild(noteCard);

    });
}
function deleteNote(id) {
    const confirmDelete = confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) {
        return;
    }

    notes = notes.filter(function(note) {
        return note.id !== Number(id);
    });

    saveNotes();
    displayNotes();

    console.log("Note deleted successfully!");
}
notesContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        const noteId = event.target.dataset.id;

        deleteNote(noteId);
    }
if (event.target.classList.contains("edit-btn")) {
        const noteId = event.target.dataset.id;
        editNote(noteId);
    }
});
noteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    addNote();
    displayNotes();
});
clearBtn.addEventListener("click", function() {
    noteForm.reset();
    errorMessage.textContent = "";
});
function searchNotes() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredNotes = notes.filter(function(note) {
        return (
            note.title.toLowerCase().includes(searchText) ||
            note.content.toLowerCase().includes(searchText)
        );
    });

    notesContainer.innerHTML = "";

    if (filteredNotes.length === 0) {
        notesContainer.innerHTML = "<p class='empty-message'>No matching notes found.</p>";
        return;
    }

    filteredNotes.forEach(function(note) {
        const noteCard = createNoteElement(note);
        notesContainer.appendChild(noteCard);
    });
}
searchInput.addEventListener("input", searchNotes);
function editNote(id) {
    const noteToEdit = notes.find(function(note) {
        return note.id === Number(id);
    });

    if (!noteToEdit) {
        return;
    }

    noteTitle.value = noteToEdit.title;
    noteContent.value = noteToEdit.content;

    // Store the ID of the note being edited
    editingNoteId = noteToEdit.id;

    // Change the button text
    addBtn.textContent = "Update Note";
}