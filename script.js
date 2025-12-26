// EduCare+ Interactive Dashboard Script

// Sample data
let students = ["Ana Cruz", "Maria Santos", "John Dela Cruz"];
let appointments = ["Dental Check-up - Nov 5", "Vision Test - Nov 6"];
let inventory = ["Paracetamol (12 left)", "Bandages (5 left)", "Alcohol (Low stock)"];

// Load example data into lists
window.onload = function() {
  updateList("studentList", students);
  updateList("appointmentList", appointments);
  updateList("inventoryList", inventory);
};

// Function to populate lists
function updateList(id, items) {
  const ul = document.getElementById(id);
  ul.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

// Menu navigation
const menuLinks = document.querySelectorAll(".menu-link");
menuLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    // Remove active class from all links
    menuLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");

    // Hide all sections
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    // Show clicked section
    const target = this.getAttribute("data-target");
    document.getElementById(target).classList.remove("hidden");
  });
});

// Add Student button
document.addEventListener("click", function(e) {
  if (e.target.id === "addStudentBtn") {
    let name = prompt("Enter new student name:");
    if (name) {
      students.push(name);
      updateList("studentList", students);
      document.getElementById("studentsCount").textContent = students.length;
      alert(`✅ Student ${name} added successfully!`);
    }
  }
});

// Simulate live appointment updates
setInterval(() => {
  const randomAppointments = Math.floor(Math.random() * 10) + 5;
  document.getElementById("appointmentsCount").textContent = randomAppointments;
}, 4000);