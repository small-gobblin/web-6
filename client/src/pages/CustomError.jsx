import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  if (error) {
    console.error(error);
  }

  return (
    <div className="section error_page" id="error-page">
      <div className="error_page__card">
        <h1 className="error_page__code">{error?.status || 404}</h1>
        <h2 className="error_page__title">Страница не найдена</h2>
        <p className="error_page__description">
          К сожалению, запрашиваемая страница не существует или возникла ошибка
          маршрутизации.
        </p>
        <p className="error_page__status">
          <i>{error?.statusText || error?.message || "Not Found"}</i>
        </p>
        <Link to="/" className="btn primary-btn error_page__btn">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;