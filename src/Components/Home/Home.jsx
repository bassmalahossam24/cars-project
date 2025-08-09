import React from 'react'
import carImage from '../../assets/Images/car 2 1.png'
import CarFrame from '../../assets/Images/Frame.png'
import styles from './Home.module.css'
import Icon1 from '../../assets/Images/image 2.png'
import Icon2 from '../../assets/Images/image 3.png'
import CarSection from '../Cars/CarSection/CarSection'
import Steps from '../Steps/Steps'
import About from '../About/About'
import Feedback from '../Feedback/Feedback'
import Download from '../Download/Download'




export default function Home() {
  return (
    <>
  <section className={`${styles.secOne}`}>
  <div className="container-fluid p-0 mt-0">
    <div className="row d-flex flex-column-reverse flex-md-row align-items-center g-0">
      
      <div  className={`${styles.secText} col-md-6 gap-3  text-center`}>
        <h1  className={`mb-4`}>
          Find, book <br/>and rent a car <span className='text-primary'>Easily</span>
        </h1>
        <p>
          Get a car wherever and whenever you need it with your IOS and Android device.
        </p>
        <div className="secIcons d-flex  gap-3 justify-content-center mt-3 ">
          <img src={Icon1} alt="" />
                    <img src={Icon2} alt="" />


        </div>
      </div>

      <div className={`${styles.secCar} col-lg-6 d-flex align-items-center justify-content-center position-relative h-100`}>
  
  {/* Frame image */}
  <img
    src={CarFrame}
    alt="Car Frame"
    className="position-absolute top-0 end-0 h-100"
    style={{ objectFit: 'contain', zIndex: 1 }}
  />

  {/* Car image */}
  <img
    src={carImage}
    alt="Car"
    className={`${styles.homeCar} img-fluid mt-4`}
    style={{ maxWidth: '100%', zIndex: 2 }}
  />
</div>


    </div>
  </div>
</section>
<CarSection/>
<Steps/>
<About/>
<Feedback/>
<Download/>
    
    </>
  )
}
