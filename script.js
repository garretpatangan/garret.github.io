// Clean Javascript logic for Garret's Formal Portfolio
document.addEventListener("DOMContentLoaded", function () {

    const formalForm = document.getElementById('formal-form');

    if (formalForm) {
        formalForm.addEventListener('submit', function (event) {
            // Stops page refresh
            event.preventDefault();

            // Minimal, professional pop-up alert
            alert('Message Sent. Thank you for your inquiry.');

            // Reset the fields
            this.reset();
        });
    }

});