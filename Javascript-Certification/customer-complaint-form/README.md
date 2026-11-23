# Customer Complaint Form

[Live Demo](https://tefol-hub.github.io/freeCodeCamp-Projects-and-Certs/Javascript-Certification/customer-complaint-form/)
[Lab Instructions](https://www.freecodecamp.org/learn/javascript-v9/lab-customer-complaint-form/build-a-customer-complaint-form)

## 📸 Preview
![Project Screenshot](./media/screenshot.png)

## 🎯 Project Goals
* **Objective:** Implement client-side form validation for a customer complaint form using regular expressions, DOM events, and the Constraint Validation API.
* **Pattern & Format Rules:** Validated order numbers (`2024` followed by six digits), product codes (`XX##-X###-XX#`), positive integer quantities, and email formatting.
* **Conditional Group Validation:** Enforced selection rules for complaint checkboxes and solution radio buttons, requiring at least 20 characters in corresponding description textareas when "Other" is selected.
* **Live Visual Feedback:** Updated field and fieldset border colors on `change` events and highlighted invalid fields on submission attempts via `validateForm()` and `isValid()`.

## 🛠️ Technologies Used
* **JavaScript (ES6):** Regular Expressions (`RegExp`), Constraint Validation API (`.checkValidity()`), `change` and `submit` event handling, DOM traversal (`.closest()`).
* **HTML5:** Semantic form controls (`<form>`, `<fieldset>`, `<legend>`, `<input>`, `<textarea>`, `<button>`), `aria-live="polite"`.
* **CSS3:** Form layout styling, custom border states, responsive container sizing.

## 🚀 How to Run
1. Navigate to: `cd Javascript-Certification/customer-complaint-form`
2. Open `index.html` in your browser.
3. Fill out or modify form fields to see live border validation feedback, then submit the form to test full validation checks.