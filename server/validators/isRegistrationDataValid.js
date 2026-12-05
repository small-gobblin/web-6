const { isObjectHasProps } = require("./utils/validators");

const isRegistrationDataValid = (data) => {
  // проверяем объект на наличие полей и соответствие типу "объект"
  isObjectHasProps(data, ["cta", "header", "button"]);

  const { button } = data;

  // проверяем внутренний объект на наличие полей
  isObjectHasProps(button, ["title", "href"]);
};

module.exports = isRegistrationDataValid;