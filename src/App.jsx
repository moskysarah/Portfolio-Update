import Header from "./components/Header"

import Hero from "./pages/Hero/Hero"
import About from "./pages/About/About"
import GithubSnake from "./pages/SnackGithub/SnackGithub"; 
import Project from "./pages/Projects/Project"
import Services from "./pages/Services/Service"
import Contact from "./pages/Contact/Contact"
import Footer from "./pages/Footer/Footer"

function App() {
  return (
    <>
      <Header />

      <Hero />
      <About />
      
      <Project />
      {/* Section GitHub Snack servant de transition vers mes projets */}
      <section id="github-activity">
        <GithubSnake />
      </section>
      <Services />
      <Contact />
      <Footer />
    </>
  )
}

export default App