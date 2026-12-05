const { isObjectHasProps } = require("./utils/validators");

const isVrPersonDataValid = (data) => {
  // проверяем объект на наличие полей и соответствие типу "объект"
  isObjectHasProps(data, [
    "illustration",
    "ctaTop",
    "header",
    "description",
    "ctaBottom",
  ]);

  const { illustration, ctaBottom } = data;

  // проверяем внутренние объекты на наличие полей
  isObjectHasProps(illustration, ["src", "alt"]);
  isObjectHasProps(ctaBottom, ["title", "href"]);
};

module.exports = isVrPersonDataValid;