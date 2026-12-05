const ErrorMessage = ({ error }) => {
  return (
    <div className="error_message">
      <p className="error_message__text">
        Ошибка загрузки данных{error ? `: ${error}` : "."}
      </p>
    </div>
  );
};

export default ErrorMessage;