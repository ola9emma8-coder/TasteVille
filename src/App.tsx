import About from "./components/About";
import Client from "./components/Client";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Herosection from "./components/Herosection";
import Menu from "./components/Menu";
import Navbar from "./components/Navbar";
import Stories from "./components/Stories";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App(){
  return(
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar />
      <Herosection />
      <About />
      <Menu />
      <Client />
      <Contact />
      <Stories />
      <Footer />
      </div>
  )
}