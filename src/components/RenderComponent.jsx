import { useEffect, useRef } from 'react'
import BestSellCourse from './bestSellingCourse/BestSellCourse.jsx'
import Cta from './cta/Cta.jsx'
import Header from './header/Header.jsx'
import FirstNav from './navigation/FirstNavbar/FirstNav.jsx'
import Navigation from './navigation/Navigation.jsx'
import TopInstructor from './topInstructor/TopInstructor.jsx'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Trusted from './trusted/Trusted.jsx'
import Footer from './footer/Footer.jsx'
import Cerficate from './Cerficate/Cerficate.jsx'
import Contact from './contact/Contact.jsx'
import LocationApi from './Location/Location.jsx'

function RenderComponent() {

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  // 🔹 har bir section uchun ref yaratamiz
  const homeRef = useRef(null)
  const kurslarRef = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)
  const teacherRef = useRef(null)
  const Location = useRef(null)

  // 🔹 Navbar ga ref’larni yuboramiz
  const sectionRefs = {
    0: homeRef,
    1: kurslarRef,
    2: aboutRef,
    3: contactRef,
    4: teacherRef,
    5: Location,

  }

  return (
    <div className='render-components'>
      <Navigation sectionRefs={sectionRefs}/>
      <FirstNav />
      <div ref={homeRef}>
      <Header />
      </div>

      <div ref={kurslarRef}>
        <BestSellCourse />
      </div>

      <div ref={aboutRef}>
        <Cerficate />
      </div>

      <TopInstructor />
      <div ref={teacherRef}>

      <Cta />
      </div>

      <div ref={contactRef}>
        <Contact />
      </div>





      {/* <div ref={Location}> */}
        <LocationApi />
      {/* </div> */}

      <Trusted />


      <Footer />
    </div>
  )
}

export default RenderComponent
