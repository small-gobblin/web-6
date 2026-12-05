import useData from "../hooks/useData";
import footerData from "../mockData/footerData";
import Preloader from "./Preloader";
import ErrorMessage from "./ErrorMessage";

export const FooterTop = ({ header, ctaButton: { title, href } }) => (
  <div className="upContent">
    <h1 className="textContent">{header}</h1>
    <div className="qtextBox">
      <a href={href}>
        <button className="textBox">{title}</button>
      </a>
    </div>
  </div>
);

export const FooterLinksColumn = ({ columnClassName, columnData }) => {
  const { title, items } = columnData;

  return (
    <div className={columnClassName}>
      <p className="headerEndPageRef">{title}</p>
      {items.map((item, index) => (
        <a key={index} href={item.href}>
          <button className="endButton">{item.title}</button>
        </a>
      ))}
    </div>
  );
};

export const FooterContactsColumn = ({ contactsColumn }) => {
  const { title, address, phone, email } = contactsColumn;

  return (
    <div className="contact">
      <p className="headerEndPageRef">{title}</p>
      <p className="adressContact">{address}</p>
      <p className="number">{phone}</p>
      <p className="adressContact">{email}</p>
    </div>
  );
};

const Footer = () => {
  const { isLoading, isError, error, data } = useData({
    endpoint: "footer",
    options: {
      method: "GET",
    },
  });

  if (isLoading) return <Preloader />;
  if (isError) return <ErrorMessage error={error} />;

  const renderedData = data || footerData;
  const {
    header,
    ctaButton,
    logo,
    address,
    linksColumn,
    companyColumn,
    contactsColumn,
  } = renderedData;

  return (
    <>
      <FooterTop header={header} ctaButton={ctaButton} />
      <div className="lowContent">
        <div className="adress">
          <img className="logoImg" src={logo.src} alt={logo.alt} />
          <p className="mainAdress">{address}</p>
        </div>
        <FooterLinksColumn
          columnClassName="diffReference"
          columnData={linksColumn}
        />
        <FooterLinksColumn
          columnClassName="company"
          columnData={companyColumn}
        />
        <FooterContactsColumn contactsColumn={contactsColumn} />
      </div>
    </>
  );
};

export default Footer;