
document.addEventListener("DOMContentLoaded", function () {

    const formalForm = document.getElementById('formal-form');

    if (formalForm) {
        formalForm.addEventListener('submit', function (event) {

            event.preventDefault();


            alert('Message Sent. Thank you for your inquiry.');

  
            this.reset();
        });
    }

});