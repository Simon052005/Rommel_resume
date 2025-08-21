// Contact Form Submission
document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Thank you for reaching out! Your message has been sent.");
});

// Comment Section Functionality
document.getElementById("comment-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const comment = document.getElementById("comment").value;

  if (name && comment) {
    const commentList = document.getElementById("comment-list");
    const newComment = document.createElement("div");
    newComment.classList.add("comment");
    newComment.innerHTML = `<strong>${name}</strong>: <p>${comment}</p>`;
    commentList.appendChild(newComment);

    // Clear input fields
    document.getElementById("name").value = "";
    document.getElementById("comment").value = "";
  }
});

// Download Resume Button
document.getElementById("download-btn").addEventListener("click", function() {
  const link = document.createElement("a");
  link.href = "path/to/your/resume.pdf"; // Replace with actual resume file path
  link.download = "John_Doe_Resume.pdf";
  link.click();
});
