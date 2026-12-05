const { isArrayHasLength, isObjectHasProps } = require("./utils/validators");

const isFooterDataValid = (data) => {
  // проверяем объект на наличие полей и соответствие типу "объект"
  isObjectHasProps(data, [
    "header",
    "ctaButton",
    "logo",
    "address",
    "linksColumn",
    "companyColumn",
    "contactsColumn",
    "copyright",
  ]);

  const { ctaButton, logo, linksColumn, companyColumn, contactsColumn } = data;

  // проверяем вложенные объекты
  isObjectHasProps(ctaButton, ["title", "href"]);
  isObjectHasProps(logo, ["src", "alt"]);
  isObjectHasProps(linksColumn, ["title", "items"]);
  isObjectHasProps(companyColumn, ["title", "items"]);
  isObjectHasProps(contactsColumn, ["title", "address", "phone", "email"]);

  // проверяем массивы ссылок в колонках
  if (
    !Array.isArray(linksColumn.items) ||
    !isArrayHasLength(linksColumn.items)
  )
    throw new Error("Поле items в linksColumn должно быть непустым массивом");

  linksColumn.items.forEach((item) =>
    isObjectHasProps(item, ["title", "href"])
  );

  if (
    !Array.isArray(companyColumn.items) ||
    !isArrayHasLength(companyColumn.items)
  )
    throw new Error("Поле items в companyColumn должно быть непустым массивом");

  companyColumn.items.forEach((item) =>
    isObjectHasProps(item, ["title", "href"])
  );
};

module.exports = isFooterDataValid;