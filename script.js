const form = document.getElementById("");
const button = document.getElementById("applybtn");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Application Submitted Successfully 🚀");

    form.reset();
});