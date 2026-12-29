import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import WorkExperience from "./components/WorkExperience";
import Contact from "./components/Contact";

function App() {
  return (
    <div>
      <NavBar/>
      <main id="main" tabIndex="-1" className="wrap">
        <Home/>
        <About/>
        <WorkExperience/>
        <Portfolio/>
        <Skills/>
        <Contact/>
      </main>
    </div>
  );
}

export default App;
