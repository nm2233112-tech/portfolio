// navbar shadow on scroll
window.addEventListener("scroll", function() {
    const header = document.getElementById("header");

    if (window.scrollY > 30) {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }
});
// simple message validation
function sendMessage(e) {
    e.preventDefault();

    const status = document.getElementById("form-status");
    status.innerHTML = "Message sent successfully ♥";
    
    // clear form
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

    return false;
}
