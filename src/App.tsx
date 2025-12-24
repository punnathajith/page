import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Layout from "./components/Layout"
import Main from "./components/Main"
import Footer from "./components/Footer"
import Aboutus from "./components/Aboutus"


function App() {


  return (
    <>
      <Layout>
        <Navbar />
        <Hero />
        <Main />
        <Aboutus />
        <Footer />
      </Layout>
    </>
  )
}

export default App
