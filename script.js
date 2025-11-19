// Simple form handling (just for demo, does not really send email)
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  document.getElementById("form-response").innerText =
    `Thank you, ${name}! Your message has been received.`;

  // Clear the form
  document.getElementById("contact-form").reset();
});
