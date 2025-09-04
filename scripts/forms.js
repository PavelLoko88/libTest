document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form");
  const inputContainers = form.querySelectorAll(".formRowItem");
  const inputs = form.querySelectorAll("input");
  const phone = document.getElementById("phone");
  const name = document.getElementById("name");
  const phoneHelpText = document.getElementById("helpTextPhone");
  const nameHelpText = document.getElementById("helpTextName");
  const circleSuccessName = document.getElementById("circleSuccessName");
  const circleSuccessPhone = document.getElementById("circleSuccessPhone");
  const circleErrorName = document.getElementById("circleErrorName");
  const circleErrorPhone = document.getElementById("circleErrorPhone");

  const checkbox = document.getElementById("checkbox");

  inputContainers.forEach((item) => {
    const input = item.querySelector("input");
    const label = item.querySelector("label");
    const helpText = item.querySelector(".formRowItemText");

    input.addEventListener("input", () => {
      if (input.value !== "") {
        input.style.border = "2px solid transparent";
        helpText.style.color = "#83898f";
      }

      if (name.value.length >= 3) {
        circleSuccessName.style.opacity = 1;
        circleErrorName.style.opacity = 0;
      } else {
        circleSuccessName.style.opacity = 0;
        circleErrorName.style.opacity = 1;
      }

      if (phone.value.length === 18) {
        console.log(phone.value.length, "Номер заполнен");
        circleSuccessPhone.style.opacity = 1;
        circleErrorPhone.style.opacity = 0;
      } else {
        circleSuccessPhone.style.opacity = 0;
        circleErrorPhone.style.opacity = 1;
      }
    });

    input.addEventListener("focus", () => {
      label.classList.add("formLabel");
    });

    input.addEventListener("blur", () => {
      if (input.value.trim() === "") {
        label.classList.remove("formLabel");
        helpText.style.opacity = 0;
      }
    });
    checkbox.addEventListener("focus", () => {
      checkbox.classList.remove("error");
    });
  });

  form.addEventListener("submit", (e) => {
    let isValid = true;
    e.preventDefault();

    inputs.forEach((input) => {
      const container = input.closest(".formRowItem");
      const helpText = container?.querySelector(".formRowItemText");
      const circleError = container?.querySelector(".circleError");

      if (input.value.trim() === "") {
        input.style.border = "2px solid red";
        helpText.style.opacity = 1;

        helpText.style.color = "red";
        circleError.style.opacity = 1;
        isValid = false;
      } else {
        input.style.border = "";
      }
      if (phone.value.length !== 18) {
        console.log(phone.value.length);
        phone.style.border = "2px solid red";
        phoneHelpText.style.opacity = 1;
        phoneHelpText.style.color = "red";
        isValid = false;
      }
      if (name.value.length < 3) {
        name.style.border = "2px solid red";
        nameHelpText.style.opacity = 1;
        nameHelpText.style.color = "red";
        isValid = false;
      }
      if (!checkbox.checked) {
        checkbox.classList.add("error");
        isValid = false;
      }
    });

    if (!isValid) {
      console.log("error");
      e.preventDefault();
    } else {
      console.log("success");
      alert("Отправлено");
      e.preventDefault();
      form.reset();

      circleSuccessPhone.style.opacity = 0;
      circleErrorPhone.style.opacity = 0;
      circleSuccessName.style.opacity = 0;
      circleErrorName.style.opacity = 0;
      const label = document.querySelectorAll("label");

      label.forEach((label) => {
        label.classList.remove("formLabel");
      });
    }
  });
});

function applyPhoneMask(input) {
  let value = input.value.replace(/\D/g, "");
  const maxLength = 11;
  if (value.length > maxLength) {
    value = value.slice(0, maxLength);
  }

  let formatted = "+7 ";
  if (value.length > 1) {
    formatted += "(" + value.slice(1, 4);
  }
  if (value.length >= 4) {
    formatted += ") " + value.slice(4, 7);
  }
  if (value.length >= 7) {
    formatted += "-" + value.slice(7, 9);
  }
  if (value.length >= 9) {
    formatted += "-" + value.slice(9, 11);
  }

  input.value = formatted;
}
