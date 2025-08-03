const addButton = document.querySelector("button.edit");
const inputContainer = document.querySelector(".input-container");

// Load notes from localStorage on page load
function showNotes() {
  inputContainer.innerHTML = localStorage.getItem("notes") || "";
}

showNotes();

// Update localStorage with current notes
function updateStorage() {
  localStorage.setItem("notes", inputContainer.innerHTML);
}

// Create a new note and append it
function createNote() {
  
  const inputBox = document.createElement("p");
  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");

  const img = document.createElement("img");
  img.src = "images/delete.png";
  img.alt = "Delete Note";
  inputContainer.appendChild(inputBox);
  inputBox.appendChild(img);

  updateStorage(); // Update storage after adding a new note
}

// Event listener for the "Add" button
addButton.addEventListener("click", () => {
  createNote();
});

// Event listener for clicks inside the input container
inputContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.closest(".input-box").remove(); // Use closest to remove the whole note container
    updateStorage();
  }
});

// Event listener for keyup inside the input container
inputContainer.addEventListener("keyup", (e) => {
  if (e.target.tagName === "P") {
    updateStorage();
  }
});

