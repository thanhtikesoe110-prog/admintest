const phoneInputField = document.querySelector("#phone");
const phoneInput = window.intlTelInput(phoneInputField, {
  initialCountry: "sg", //defautl singapore
  utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
});

// number only
phoneInputField.addEventListener('keypress', function (e) {
    if (e.which < 48 || e.which > 57) {
        e.preventDefault();
    }
});