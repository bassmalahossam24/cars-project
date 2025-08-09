import React from 'react'
import carImage from '../../assets/Images/Audi 1.png'
import icon1 from '../../assets/Images/wallet.png'
import icon2 from '../../assets/Images/user-tick.png'
import icon3 from '../../assets/Images/24-support.png'
import icon4 from '../../assets/Images/messages-2.png'
import styles from './About.module.css'
import CarFrame from '../../assets/Images/Vector.png'




export default function About() {
  return (
    <section>
          <div className="container-fluid px-0  h-100  ">
        <div className="row align-items-center  gx-0" >

        

          <div className={` col-lg-6 d-none d-lg-flex  align-items-center justify-content-center position-relative h-100 `}>
            
            {/* Frame image */}
            <img
              src={CarFrame}
              alt="Car Frame"
              className="position-absolute top-0 start-0 h-100"
              style={{ objectFit: 'contain', zIndex: 1 }}
            />
          
            {/* Car image */}
            <img
              src={carImage}
              alt="Car"
              className="img-fluid w-100"
              style={{ maxWidth: '100%', zIndex: 2 }}
            />
          </div>

          {/* Text Content */}
          <div className="col-md-6 p-2 mt-3">
            <button className={styles.chooseBtn}>WHY CHOOSE US</button>
            <h2 className={styles.heading}>
              We offer the best experience with our rental deals
            </h2>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <img src={icon1} alt="icon" />
              </div>
              <div>
                <h5 className={styles.title}>Best price guaranteed</h5>
                <p className={styles.desc}>
                  Find a lower price? We’ll refund you 100% of the difference.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <img src={icon2} alt="icon" />
              </div>
              <div>
                <h5 className={styles.title}>24 hour car delivery</h5>
                <p className={styles.desc}>
                  Book your car anytime and we will deliver it directly to you.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <img src={icon3} alt="icon" />
              </div>
              <div>
                <h5 className={styles.title}>Best price guaranteed</h5>
                <p className={styles.desc}>
                  Find a lower price? We’ll refund you 100% of the difference.
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.iconBox}>
                <img src={icon4} alt="icon" />
              </div>
              <div>
                <h5 className={styles.title}>24/7 technical support</h5>
                <p className={styles.desc}>
                  Have a question? Contact Rentcars support any time when you have problem.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
      
    
  )
}
