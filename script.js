const exploreBtn = document.getElementById("exploreBtn");
const eventsSection = document.getElementById("events");

exploreBtn.addEventListener("click", function() {
    eventsSection.scrollIntoView({
        behavior: "smooth"
    });
});
const registerButtons = document.querySelectorAll(".register-btn");
const registrationSection = document.getElementById("registration");
const selectedEvent = document.getElementById("selectedEvent");

registerButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const eventName = button.dataset.event;

        selectedEvent.value = eventName;

        registrationSection.scrollIntoView({
            behavior: "smooth"
        });

    });
});
const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const email = document.getElementById("email").value;
    const collegeName = document.getElementById("collegeName").value;
    const eventName = selectedEvent.value;

    const registration = {
    studentName: studentName,
    email: email,
    collegeName: collegeName,
    eventName: eventName
};

let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

registrations.push(registration);

localStorage.setItem("registrations", JSON.stringify(registrations));

alert("Registration Successful!");

    registrationForm.reset();
});
function displayRegistrations() {

    const registrationsList = document.getElementById("registrationsList");

    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    registrationsList.innerHTML = "";

    if (registrations.length === 0) {
        registrationsList.innerHTML = "<p>No registrations yet.</p>";
        return;
    }

    registrations.forEach(function(registration) {

        const card = document.createElement("div");

        card.classList.add("registration-card");

        card.innerHTML = `
            <h3>${registration.studentName}</h3>
            <p>Email: ${registration.email}</p>
            <p>College: ${registration.collegeName}</p>
            <p>Event: ${registration.eventName}</p>
        `;

        registrationsList.appendChild(card);

    });
}

displayRegistrations();