const name = document.querySelector(".name");
const email = document.querySelector(".email");
const subject = document.querySelector(".subject");
const phone = document.querySelector(".phone");
const form = document.querySelector('form');

const errorname = document.querySelector('.error-name');
const erroremail = document.querySelector('.error-email');
const errorphone = document.querySelector('.error-phone');
const errorsubject = document.querySelector('.error-subject');

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let hasError = false;

    // Name Validation
    if (!name.value.trim()) {
        errorname.textContent = "Please enter your name";
        hasError = true;
    } else {
        errorname.textContent = "";
    }

    // Email Validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
        erroremail.textContent = "Please enter your email";
        hasError = true;
    } else if (!emailPattern.test(email.value)) {
        erroremail.textContent = "Please enter a valid email";
        hasError = true;
    } else {
        erroremail.textContent = "";
    }

    // Subject Validation
    if (!subject.value.trim()) {
        errorsubject.textContent = "Please enter a subject";
        hasError = true;
    } else {
        errorsubject.textContent = "";
    }

    // Phone Validation
    const phonePattern = /^[0-9\s\-+()]{7,}$/;
    if (!phone.value.trim() && !phonePattern.test(phone.value)) {
        errorphone.textContent = "Please enter a valid phone number";
        hasError = true;
    } else {
        errorphone.textContent = "";
    }



    if (!hasError) {
    const userData = {
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      subject:subject.value.trim()
    };

    // Fetch existing users or start a new array
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    users.push(userData);

    // Store back to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Message send successfully!");
    form.reset();
  }


   
});
