import React from "react";
import styles from "./Steps.module.css";
import locationIcon from "../../assets/Images/location-tick.png";
import calenderIcon from "../../assets/Images/calendar.png";
import carIcon from "../../assets/Images/car.png";
import frame1Icon from "../../assets/Images/Frame 24.png";
import frame2Icon from "../../assets/Images/Frame 25.png";
import frame3Icon from "../../assets/Images/Frame 26.png";
import frame4Icon from "../../assets/Images/Frame 27.png";

export default function Steps() {
   const frames = [frame1Icon, frame2Icon, frame3Icon, frame4Icon];
  return (
    <>
      <div className="container mt-5">
        <div className="containerTitle text-center">
          <button
            type="button"
            className={`rounded-3 ${styles.titleButton} text-primary`}
          >
            HOW IT WORKS
          </button>
          <div className={` mt-2 ${styles.titleText}`}>
            Rent with following 3 working steps
          </div>
        </div>
        <div className="row text-center mt-4">
          <div className="col-md-4 mb-5">
            <div className="d-flex flex-column align-items-center">
              <div
                className={`${styles.iconBox} d-flex justify-content-center align-items-center`}
              >
                <img src={locationIcon} alt="Location icon" />
              </div>
              <h2 className="fw-bold mt-4">Choose location</h2>
              <p className="text-muted">Choose your and find your best car</p>
            </div>
          </div>

          <div className="col-md-4 mb-5">
            <div className="d-flex flex-column align-items-center">
              <div
                className={`${styles.iconBox} d-flex justify-content-center align-items-center`}
              >
                <img src={calenderIcon} alt="Calendar icon" />
              </div>
              <h2 className="fw-bold mt-4">Pick-up date</h2>
              <p className="text-muted">
                Select your pick up date and time to book your car
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-5">
            <div className="d-flex flex-column align-items-center">
              <div
                className={`${styles.iconBox} d-flex justify-content-center align-items-center`}
              >
                <img src={carIcon} alt="Car icon" />
              </div>
              <h2 className="fw-bold mt-4">Book your car</h2>
              <p className="text-muted">
                Book your car and we will deliver it directly to you
              </p>
            </div>
          </div>
        </div>

  <div className={`mt-5 ${styles.sliderWrapper}`}>
      <div className={styles.iconSlider}>
        <div className={styles.slide}><img src={frame1Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame2Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame3Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame4Icon} alt="" /></div>

       
        <div className={styles.slide}><img src={frame1Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame2Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame3Icon} alt="" /></div>
        <div className={styles.slide}><img src={frame4Icon} alt="" /></div>
      </div>
    </div>


      </div>
    </>
  );
}
