const form = document.getElementById("signup-form");
const modal = document.getElementById("success-modal");
const modalMessage = document.getElementById("modal-message");
const modalClose = document.getElementById("modal-close");

const messages = {
  required: "This field is required.",
  email: "Enter a valid email address.",
  instagram: "Use only letters, numbers, dots, and underscores.",
  experience: "Select your experience level.",
  terms: "You must agree to continue.",
};

function setError(field, message) {
  const wrapper = field.closest(".field");
  const errorEl = wrapper?.querySelector(".field__error");
  const input = field.matches("input, select, textarea") ? field : null;

  if (input) input.classList.toggle("field--invalid", Boolean(message));
  if (errorEl) errorEl.textContent = message || "";
}

function clearErrors() {
  form.querySelectorAll(".field--invalid").forEach((el) => el.classList.remove("field--invalid"));
  form.querySelectorAll(".field__error").forEach((el) => (el.textContent = ""));
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateField(input) {
  const { name, value, type, checked, required } = input;

  if (type === "checkbox" && name === "terms") {
    if (!checked) {
      setError(input, messages.terms);
      return false;
    }
    setError(input, "");
    return true;
  }

  if (type === "radio" && name === "experience") {
    const selected = form.querySelector('input[name="experience"]:checked');
    const fieldset = input.closest(".field--group");
    const errorEl = fieldset?.querySelector(".field__error");
    if (!selected) {
      if (errorEl) errorEl.textContent = messages.experience;
      return false;
    }
    if (errorEl) errorEl.textContent = "";
    return true;
  }

  if (!required && !value.trim()) {
    setError(input, "");
    return true;
  }

  if (required && !value.trim()) {
    setError(input, messages.required);
    return false;
  }

  if (type === "email" && !validateEmail(value)) {
    setError(input, messages.email);
    return false;
  }

  if (name === "instagram" && value && !/^[a-zA-Z0-9._]{1,30}$/.test(value)) {
    setError(input, messages.instagram);
    return false;
  }

  setError(input, "");
  return true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const fields = [...form.querySelectorAll("input[required], input[name='instagram']")];
  const experienceOk = validateField(form.querySelector('input[name="experience"]'));
  const termsOk = validateField(form.querySelector('input[name="terms"]'));

  const fieldsOk = fields
    .filter((f) => f.name !== "experience" && f.name !== "terms")
    .every((f) => validateField(f));

  if (!fieldsOk || !experienceOk || !termsOk) return;

  const data = new FormData(form);
  const firstName = data.get("firstName");
  modalMessage.textContent = `Thanks, ${firstName}! You're entered — we'll email you if you're selected.`;
  modal.showModal();
  form.reset();
});

form.querySelectorAll("input").forEach((input) => {
  input.addEventListener("blur", () => {
    if (input.required || input.value || input.name === "terms") {
      validateField(input);
    }
  });

  input.addEventListener("input", () => {
    if (input.classList.contains("field--invalid")) {
      validateField(input);
    }
  });
});

modalClose.addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});
