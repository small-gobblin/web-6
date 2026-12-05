import useData from "../hooks/useData";
import registrationData from "../mockData/registrationData";
import Preloader from "./Preloader";
import ErrorMessage from "./ErrorMessage";

export const RegistrationLeft = ({ cta, header }) => (
  <div className="left_container_reg">
    <p className="cta_reg">{cta}</p>
    <h3 className="content_reg">{header}</h3>
  </div>
);

export const RegistrationButton = ({ button: { title, href } }) => (
  <a href={href}>
    <button className="cta_buttons__start">{title}</button>
  </a>
);

const Registration = () => {
  const { isLoading, isError, error, data } = useData({
    endpoint: "registration",
    options: {
      method: "GET",
    },
  });

  if (isLoading) return <Preloader />;
  if (isError) return <ErrorMessage error={error} />;

  const renderedData = data || registrationData;
  const { cta, header, button } = renderedData;

  return (
    <>
      <RegistrationLeft cta={cta} header={header} />
      <RegistrationButton button={button} />
    </>
  );
};

export default Registration;