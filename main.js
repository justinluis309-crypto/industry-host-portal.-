// main.js - Industry Host Portal Logic
document.addEventListener('DOMContentLoaded', () => {
    console.log("Portal Initialized. Ready for client intake.");
    
    // Friendly welcome
    setTimeout(() => {
        alert("Welcome to the Industry Host Portal! \n\nSubmit your project details to begin your journey to public recognition.");
    }, 1500);

    // Logic to detect form submission inside the iframe
    // Note: We use a message listener to interact with the Google Form iframe
    window.addEventListener("message", (event) => {
        if (event.data && event.data.type === "form-submitted") {
            alert("Success! Your project has been registered. We are now preparing your promotional campaign.");
        }
    });
});
