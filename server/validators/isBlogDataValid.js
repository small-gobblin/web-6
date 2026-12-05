const { isArrayHasLength, isObjectHasProps } = require("./utils/validators");

const isBlogDataValid = (data) => {
  // проверяем объект на наличие полей и соответствие типу "объект"
  isObjectHasProps(data, ["header", "posts"]);

  const { posts } = data;

  // проверяем внутренний массив на наличие длины и соответствие типу "массив"
  if (!Array.isArray(posts) || !isArrayHasLength(posts))
    throw new Error("Поле posts должно быть непустым массивом");

  // проверяем каждый пост и его вложенные объекты
  posts.forEach((post) => {
    isObjectHasProps(post, ["img", "date", "title", "link"]);
    isObjectHasProps(post.img, ["src", "alt"]);
    isObjectHasProps(post.link, ["title", "href"]);
  });
};

module.exports = isBlogDataValid;