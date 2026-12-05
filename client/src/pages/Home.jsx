import Header from "../components/Header";
import Hero from "../components/Hero";
import Brands from "../components/Brands";
import WhatIsChatGpt from "../components/WhatIsChatGpt";
import FutureHere from "../components/FutureHere";
import VrPerson from "../components/VrPerson";
import Registration from "../components/Registration";
import Blog from "../components/Blog";
import Footer from "../components/Footer";
import Copyright from "../components/Copyright";

const Home = ({ isEditable }) => {
  return (
    <>
      <section
        className="section header"
        id="header"
        // contentEditable={isEditable}
      >
        <Header />
      </section>
      <section className="section hero_section" id="hero">
        <Hero />
      </section>
      <section className="section brands_section" id="brands">
        <Brands />
      </section>
      <section className="section what_is_chatgpt_section" id="what-is">
        <WhatIsChatGpt />
      </section>
      <section className="section future_here" id="future">
        <FutureHere />
      </section>
      <section className="section VR_person" id="vr-person">
        <VrPerson />
      </section>
      <section className="section registration" id="registration">
        <Registration />
      </section>
      <section className="section blog" id="blog">
        <Blog />
      </section>
      <section className="sectionEnd" id="footer">
        <Footer />
      </section>
      <section className="allRight" id="copyright">
        <Copyright />
      </section>
    </>
  );
};

export default Home;
