
const registrationForm = document.getElementById("campRegistrationForm");

// Registration form submit event
registrationForm.addEventListener("submit", async function (event) {

    // Stop page from reloading
    event.preventDefault();

    // Collect form data
    const registrationData = {
        name: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value,
        contact: document.getElementById("contact").value.trim(),
        camp: document.getElementById("camp").value
    };

    try {

        // Send data to Flask backend
        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(registrationData)
        });

        const result = await response.json();

        // Show confirmation message
        let message = document.getElementById("registrationMessage");

        if (!message) {
            message = document.createElement("p");
            message.id = "registrationMessage";
            registrationForm.insertAdjacentElement("afterend", message);
        }

        if (response.ok && result.success) {

            message.textContent = result.message;
            message.style.color = "green";

            // Clear form after successful registration
            registrationForm.reset();

        } else {
            message.textContent = "Registration failed. Please try again.";
            message.style.color = "red";
        }

    } catch (error) {

        console.error("Error:", error);

        let message = document.getElementById("registrationMessage");

        if (!message) {
            message = document.createElement("p");
            message.id = "registrationMessage";
            registrationForm.insertAdjacentElement("afterend", message);
        }

        message.textContent = "Unable to connect to server. Please try again.";
        message.style.color = "red";
    }

});
