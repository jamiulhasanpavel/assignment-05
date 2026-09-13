
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import TechnologyList from "./Components/TechnologyList";
import YourStack from "./Components/YourStack";
import Footer from "./Components/Footer";
import './App.css'
function App() {
 

  return (
    <>
    <div className="min-h-screen bg-white text-gray-900"></div>
      <Navbar/>
      <main>
        <Hero />
        <TechnologyList />
        <YourStack />
       
      </main>
       <Footer/>
     
    </>
  )
}

export default App
