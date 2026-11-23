const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const orderNumInput = document.getElementById("order-no");
const prodCodeInput = document.getElementById("product-code");
const quantityInput = document.getElementById("quantity");
const complaints = document.getElementById("complaints-group");
const complaintDescription = document.getElementById("complaint-description");
const solutions = document.getElementById("solutions-group");
const solutionDescription = document.getElementById("solution-description"); 
const form = document.getElementById("form");
const submitBtn = document.getElementById("submit-btn");

/* function that handles when each element is false
it should turn border red while false and green when true
and can be combined with the validating function/feature */

function hasName() {
  const trimmedInput = nameInput.value.trim();
  return !(trimmedInput === "");
}

function hasValidEmail() {
  const regex = /^\w+@[a-zA-Z]+\.com$/;
  return regex.test(emailInput.value);
}

function isValidNumSequence() {
  const regex = /^2024\d{6}$/;
  return regex.test(orderNumInput.value);
}

function isValidProdCode() {
  const regex = /^[a-z]{2}\d{2}-[a-z]\d{3}-[a-z]{2}\d$/i;
  return regex.test(prodCodeInput.value);
}

function isQuantValid() {
  if (quantityInput.value === "") {
    return false;
  }
  if (!Number.isInteger(Number(quantityInput.value))) {
    return false;
  }
  if (!quantityInput.checkValidity()) {
    return false;
  }

  return true;
}

function isComplaintChecked() {
  return [...document.querySelectorAll('input[name="complaint"]')].some(complaint => complaint.checked);
}

function isValidComplaintDescription() {
  if (document.getElementById("other-complaint").checked) {
    if (complaintDescription.value.length < 20) {
      return false;
    }
  }
  return true;
}

function isSolutionChecked() {
  return [...document.querySelectorAll('input[name="solutions"]')].some(solution => solution.checked);
}

function isValidSolutionDescription() {
  if (document.getElementById("other-solution").checked) {
    if (solutionDescription.value.length < 20) {
      return false;
    }
  }
  return true;
} 

function validateForm() {
  return {
    "full-name": hasName(), 
    "email": hasValidEmail(), 
    "order-no": isValidNumSequence(), 
    "product-code": isValidProdCode(), 
    "quantity": isQuantValid(), 
    "complaints-group": isComplaintChecked(), 
    "complaint-description": isValidComplaintDescription(), 
    "solutions-group": isSolutionChecked(), 
    "solution-description": isValidSolutionDescription()
  }
}

function isValid(fieldObj) {
  for (const key in fieldObj) {
    if (!fieldObj[key]) {
      return false;
    }
  }
  return true;
}

form.addEventListener("change", (e) => {
  console.log(e.target.id);
  if (
    (
      e.target.tagName === "INPUT" && 
      !(
        e.target.type === "checkbox" ||
        e.target.type === "radio"
      )
    ) ||
    e.target.tagName === "TEXTAREA"
  ) {
    e.target.style.borderColor = validateForm()[e.target.id] ? "green" : "red";
  }

  if (
    e.target.type === "checkbox" ||
    e.target.type === "radio"
  ) {
    e.target.closest("fieldset").style.borderColor = validateForm()[e.target.closest("fieldset").id] ? "green" : "red";
  }
})

submitBtn.addEventListener("click", () => {
  if (!isValid(validateForm())) {
    for (const key in validateForm()) {
      if (!validateForm()[key]) {
        document.getElementById(key).style.borderColor = "red";
      }
    }
  }
});

form.addEventListener("submit", e => {
  e.preventDefault();
  isValid()
});