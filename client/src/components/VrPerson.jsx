import useData from "../hooks/useData";
import vrPersonData from "../mockData/vrPersonData";
import Preloader from "./Preloader";
import ErrorMessage from "./ErrorMessage";

export const VrPersonIllustration = ({ illustration: { src, alt } }) => (
  <div className="image">
    <img src={src} alt={alt} />
  </div>
);

export const VrPersonContent = ({
  ctaTop,
  header,
  description,
  ctaBottom: { title, href },
}) => (
  <div className="text_content_person">
    <p className="right_cta">{ctaTop}</p>
    <h2>{header}</h2>
    <p className="container__content">{description}</p>
    <a href={href} className="right_cta_a">
      {title}
    </a>
  </div>
);

const VrPerson = () => {
  const { isLoading, isError, error, data } = useData({
    endpoint: "vr-person",
    options: {
      method: "GET",
    },
  });

  if (isLoading) return <Preloader />;
  if (isError) return <ErrorMessage error={error} />;

  const renderedData = data || vrPersonData;
  const { illustration, ctaTop, header, description, ctaBottom } =
    renderedData;

  return (
    <div className="container_person">
      <VrPersonIllustration illustration={illustration} />
      <VrPersonContent
        ctaTop={ctaTop}
        header={header}
        description={description}
        ctaBottom={ctaBottom}
      />
    </div>
  );
};

export default VrPerson;