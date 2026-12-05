import useData from "../hooks/useData";
import footerData from "../mockData/footerData";
import Preloader from "./Preloader";
import ErrorMessage from "./ErrorMessage";

const Copyright = () => {
  const { isLoading, isError, error, data } = useData({
    endpoint: "footer",
    options: {
      method: "GET",
    },
  });

  if (isLoading) return <Preloader />;
  if (isError) return <ErrorMessage error={error} />;

  const renderedData = data || footerData;
  const { copyright } = renderedData;

  return <p>{copyright}</p>;
};

export default Copyright;