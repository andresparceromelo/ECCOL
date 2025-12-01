import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import MissionVision from './components/MissionVision'
import ProductShowcase from './components/ProductShowcase'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <MissionVision />
      <ProductShowcase />
      <Footer />
    </div>
  )
}

export default App
