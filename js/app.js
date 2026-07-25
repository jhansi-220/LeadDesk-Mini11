import {
  db,
  collection,
  addDoc,
  serverTimestamp
} from "./firebase.js";

const form = document.getElementById("leadForm");
const success = document.getElementById("success");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    await addDoc(collection(db, "leads"), {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      budget: document.getElementById("budget").value,
      message: document.getElementById("message").value,
      status: "New",
      createdAt: serverTimestamp()
    });

    success.classList.remove("d-none");
    form.reset();

  } catch (error) {
    console.error(error);
    alert("Error: " + error.message);
  }
});