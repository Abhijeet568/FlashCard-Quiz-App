const defaultCards = [
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language"
  },
  {
    question: "Which CSS property is used to change the text color?",
    answer: "The 'color' property"
  },
  {
    question: "What is the difference between '==' and '===' in JavaScript?",
    answer: "'==' compares values only, while '===' compares both value and data type."
  }
];

let flashcards = JSON.parse(localStorage.getItem("flashcards")) || defaultCards;
let currentIndex = 0;
let isFlipped = false;
let isEditing = false;

const cardCount = document.getElementById("card-count");
const flashcardBox = document.getElementById("flashcard");
const questionText = document.getElementById("question-text");
const answerText = document.getElementById("answer-text");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const toggleBtn = document.getElementById("toggle-btn");

const addBtn = document.getElementById("add-btn");
const editBtn = document.getElementById("edit-btn");
const deleteBtn = document.getElementById("delete-btn");

const formContainer = document.getElementById("form-container");
const formTitle = document.getElementById("form-title");
const cardForm = document.getElementById("card-form");
const questionInput = document.getElementById("question-input");
const answerInput = document.getElementById("answer-input");
const cancelBtn = document.getElementById("cancel-btn");

function saveToStorage() {
  localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

function updateFlipState() {
  flashcardBox.classList.toggle("flipped", isFlipped);
  toggleBtn.textContent = isFlipped ? "Show Question" : "Show Answer";
}

function flipCard() {
  if (flashcards.length === 0) return;
  isFlipped = !isFlipped;
  updateFlipState();
}

function renderCard() {
  if (flashcards.length === 0) {
    cardCount.textContent = "Card 0 of 0";
    questionText.textContent = "No flashcards available. Click 'Add Card' to create one.";
    answerText.textContent = "";
    isFlipped = false;
    updateFlipState();

    prevBtn.disabled = true;
    nextBtn.disabled = true;
    toggleBtn.disabled = true;
    editBtn.disabled = true;
    deleteBtn.disabled = true;
    return;
  }

  const currentCard = flashcards[currentIndex];
  cardCount.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;
  questionText.textContent = currentCard.question;
  answerText.textContent = currentCard.answer;

  updateFlipState();

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === flashcards.length - 1;
  toggleBtn.disabled = false;
  editBtn.disabled = false;
  deleteBtn.disabled = false;
}

flashcardBox.addEventListener("click", flipCard);
toggleBtn.addEventListener("click", flipCard);

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    isFlipped = false;
    renderCard();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    isFlipped = false;
    renderCard();
  }
});

addBtn.addEventListener("click", () => {
  isEditing = false;
  formTitle.textContent = "Add New Flashcard";
  questionInput.value = "";
  answerInput.value = "";
  formContainer.classList.remove("hidden");
});

editBtn.addEventListener("click", () => {
  if (flashcards.length === 0) return;

  isEditing = true;
  formTitle.textContent = "Edit Flashcard";
  questionInput.value = flashcards[currentIndex].question;
  answerInput.value = flashcards[currentIndex].answer;
  formContainer.classList.remove("hidden");
});

deleteBtn.addEventListener("click", () => {
  if (flashcards.length === 0) return;

  flashcards.splice(currentIndex, 1);
  if (currentIndex >= flashcards.length && currentIndex > 0) {
    currentIndex--;
  }
  isFlipped = false;
  saveToStorage();
  renderCard();
});

cancelBtn.addEventListener("click", () => {
  formContainer.classList.add("hidden");
  cardForm.reset();
});

cardForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const question = questionInput.value.trim();
  const answer = answerInput.value.trim();

  if (!question || !answer) return;

  if (isEditing) {
    flashcards[currentIndex] = { question, answer };
  } else {
    flashcards.push({ question, answer });
    currentIndex = flashcards.length - 1;
  }

  isFlipped = false;
  saveToStorage();
  renderCard();
  formContainer.classList.add("hidden");
  cardForm.reset();
});

renderCard();