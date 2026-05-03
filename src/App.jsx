import About from "./components/about/About"
import Experience from "./components/Experience/Experience"
import Footer from "./components/footer/Footer"
import Home from "./components/home/Home"
import Navbar from "./components/Navbar"
import Projects from "./components/Projects/Projects"

function App() {
  return (
    <div className="bg-[#171d32] min-h-screen w-full">
      <Navbar/>
      <Home/>
      <About/>
      <Experience/>
      <Projects/>
      <Footer/>
    </div>
  )
}

export default App