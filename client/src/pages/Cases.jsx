import { Link } from "react-router-dom";

const Cases = () => {
  return (
    <div className="section error_page">
      <div className="error_page__card">
        <h1>Кейсы</h1>
        <p className="error_page__description">
          Примеры использования GPT-4.
        </p>
        <Link to="/" className="btn primary-btn error_page__btn">
          На главную
        </Link>
      </div>
    </div>
  );
};

export default Cases;