import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WorkProcess } from "./components/WorkProcess";
import { Pricing } from "./components/Pricing";
import { Services } from "./components/Services";
import { Contacts } from "./components/Contacts";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <div className="header-bar">
        <Header />
      </div>
      <main id="main">
        <Hero />
        <WorkProcess />
        <Pricing />
        <Services />
        <Faq />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
