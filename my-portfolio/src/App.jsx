import Customcursor from "./components/Customcursor.jsx";
import IntroAnimation from "./components/IntroAnimation.jsx";
import Navbar from "./components/Navbar.jsx";
// import ParticlesBackground from "./components/ParticlesBackground.jsx";
import About from "./sections/About.jsx";
import Contact from "./sections/Contact.jsx";
import Experience from "./sections/Experience.jsx";
import Footer from "./sections/Footer.jsx";
import Home from "./sections/Home.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import React from "react";


export default function App(){
const[introDone , setIntroDone] = React.useState(false);

  return(
<>
{!introDone && <IntroAnimation onFinish={() => setIntroDone(true)}/>}

{introDone && (
<div className="relative gradient text-white">
{/* <ParticlesBackground/> */}
<Customcursor/>

<Navbar/>
<Home/>
<About/>
<Skills/>
<Projects/>
<Experience/>
<Testimonials/>
<Contact/>
<Footer/>


</div>
)}
</>
  )
}