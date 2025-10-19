
function openModal() {
  document.getElementById("bookingModal").style.display = "block";
}
function closeModal() {
  document.getElementById("bookingModal").style.display = "none";
}
function submitBooking(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;

  if (name && date) {
    alert(`Thank you, ${name}! Your appointment is confirmed for ${date}. 💅`);
    closeModal();
    document.querySelector("#bookingModal form").reset();
  } else {
    alert("Please fill in all fields.");
  }
}

