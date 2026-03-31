import "./App.css";

import Title from "./components/Title";
import Header from "./components/Header";
import ProfileImage from "./components/ProfileImage";
import Contact from "./components/Contact";
import Summary from "./components/Summary";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Awards from "./components/Awards";
import Language from "./components/Language";
import BackLink from "./components/BackLink";
import Impact from "./components/Impact";



export default function App() {
  return (
    <>
      <Title />
      <Header />
      <ProfileImage />
      <Contact />
      <Summary />
      <Education />
      <Experience />
      <Skills />
      <Awards />
      <Language />
      <BackLink/>
      <Impact />
    </>
  );
}