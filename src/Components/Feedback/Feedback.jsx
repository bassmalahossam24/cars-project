import React from 'react'


export default function Feedback() {
  return (
    <div>
      <section className="bg-light py-5">
  <div className="container text-center">
    <button className="btn  mb-3 px-4 py-1 fw-bold text-primary" style={{ borderRadius: '10px', backgroundColor: 'rgba(21, 114, 211, 0.1)'  }}>
      TEST IMONIALS
    </button>
    <h2 className="fw-bold mb-5">What people say about us?</h2>

    <div className="row justify-content-center g-4">
      {/* Testimonial 1 */}
      <div className="col-md-6 col-lg-5">
        <div className="d-flex bg-white shadow rounded overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
            alt="user1"
            className="img-fluid"
            style={{ width: '40%', objectFit: 'cover' }}
          />
          <div className="p-3 text-start">
            <h4 className="fw-bold mb-1">5.5 <span className="fs-6 fw-normal">stars</span></h4>
            <div className="text-warning mb-2">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fas fa-star"></i>
              ))}
            </div>
            <p className="mb-2" style={{ fontSize: '15px' }}>
              “I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.”
            </p>
            <p className="fw-semibold mb-0">Charlie Johnson</p>
            <small className="text-muted">Last updated 3 mins ago</small>
          </div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="col-md-6 col-lg-5">
        <div className="d-flex bg-white shadow rounded overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
            alt="user2"
            className="img-fluid"
            style={{ width: '40%', objectFit: 'cover' }}
          />
          <div className="p-3 text-start">
            <h4 className="fw-bold mb-1">5.5 <span className="fs-6 fw-normal">stars</span></h4>
            <div className="text-warning mb-2">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fas fa-star"></i>
              ))}
            </div>
            <p className="mb-2" style={{ fontSize: '15px' }}>
              “I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.”
            </p>
            <p className="fw-semibold mb-0">Charlie Johnson</p>
            <small className="text-muted">Last updated 3 mins ago</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}
