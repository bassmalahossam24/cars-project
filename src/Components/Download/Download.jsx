import React from 'react'
import iphone14Img from '../../assets/Images/iPhone-14.png'
import styles from './Download.module.css'
import googlePlay from '../../assets/Images/image 2.png'
import AppStore  from '../../assets/Images/image 3.png'



export default function Download() {
  return (
    <div>
       <section className="section-6 mb-2 ">
        <div className="container mt-5">
          <div className="row ">
            <div className="col-lg-6 ">
              <h3>
                Download Rentcars App for
                <span className="text-primary"> FREE </span>
              </h3>
              <p className="fs-5">
                For faster, easier booking and exclusive deals.
              </p>
              <img src={googlePlay} alt="" className="me-2 mb-3 " />
              <img src={AppStore} className="mb-3" />
              <form className="">
                <div className="mb-3">
                  <input
                    type="text"
                    class="form-control"
                    placeholder="Name"
                    id="name"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    class="form-control"
                    id="phone"
                    placeholder="Phone Number"
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="exampleInputEmail1"
                    aria-describedby="emailHelp"
                    placeholder="Email"
                  />
                </div>

                <button type="submit" class="btn btn-primary">
                  Submit
                </button>
              </form>
            </div>
            <div className="col-lg-6 ">
              <div className="img-fluid d-none d-lg-flex justify-content-center ">
                <img
                  src={iphone14Img}
                  alt=""
                  className={`${styles.iphoneIMg}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
