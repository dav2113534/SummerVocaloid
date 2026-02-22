import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Covers from './components/Covers'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Covers />
        <About />
      </main>
      <Footer />
    </>
  )
}

export default App
