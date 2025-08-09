import React, { useEffect, useState } from "react";
import styles from './CarSection.module.css';
import axios from 'axios';
import Car1 from '../../../assets/Images/image14.png';
import Car2 from '../../../assets/Images/image15.png';
import Car3 from '../../../assets/Images/image16.png';
import Car4 from '../../../assets/Images/image17.png';
import { Link } from 'react-router-dom'

export default function CarSection() {
  let [allCars, setAllCars] = useState([]);
  let [cars, setCars] = useState([]);
  let [searchTerm, setSearchTerm] = useState("");

  const Images = [Car1, Car2, Car3, Car4];

  let getCars = async () => {
    try {
      let response = await axios.get('https://myfakeapi.com/api/cars/');
      let carsData = response.data.cars || [];
      setAllCars(carsData);
      setCars(carsData.slice(0, 4)); 
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getCars();
  }, []);

 const handleSearch = () => {
  if (searchTerm.trim() === "") {
    setCars(allCars.slice(0, 4));
  } else {
    const filtered = allCars.filter((car) =>
      car.car_model.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setCars(filtered.slice(0, 4)); 
  }
};


  return (
    <div className="container mb-3 mt-0">
      {/* Search Bar */}
      <div className={`${styles.searchBar} d-flex justify-content-center w-100`}>
        <div className="input-group" style={{ maxWidth: '800px' }}>
          <span className="input-group-text bg-white rounded-start-pill">
            <i className="fa-solid fa-location-dot text-secondary"></i>
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search by Model"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="btn btn-primary rounded-end-pill px-4"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="buttonWrap d-flex justify-content-center w-100 mt-5">
        <button
          className="btn px-4 py-1 fw-bold text-primary"
          style={{ borderRadius: '10px', backgroundColor: 'rgba(21, 114, 211, 0.1)' }}
        >
          POPULAR RENTAL DEALS
        </button>
      </div>
      <div className="title d-flex justify-content-center w-100 mt-3 text-center">
        <h2>Most popular cars rental deals</h2>
      </div>

      {/* Cars List */}
      <div className="carsWrapper container mt-5">
        <div className="row">
          {cars.map((car, index) => (
            <div className="col-md-3 mb-4" key={car.id}>
              <div className="card shadow-sm border-1 rounded-4 p-3 h-100">
                <img
                  src={Images[index % Images.length]}
                  className="card-img-top img-fluid"
                  alt={car.car}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{car.car} {car.car_model}</h5>
                  <div className="d-flex align-items-center mb-2">
                    <i className="fa-solid fa-star text-warning me-1"></i>
                    <span className="fw-bold">4.8</span>
                    <small className="text-muted ms-1">(2,436 reviews)</small>
                  </div>
                  <div className="d-flex flex-wrap text-muted small mb-2">
                    <div className="me-3">
                      <i className="fa-solid fa-user-group me-1"></i> 4 Passengers
                    </div>
                    <div>
                      <i className="fa-solid fa-gears me-1"></i> Auto
                    </div>
                  </div>
                  <div className="d-flex flex-wrap text-muted small mb-3">
                    <div className="me-3">
                      <i className="fa-regular fa-snowflake me-1"></i> Air Conditioning
                    </div>
                    <div>
                      <i className="fa-solid fa-car-side me-1"></i> 4 Doors
                    </div>
                  </div>
                  <div className="mb-3 mt-auto">
                    <small className="text-muted">Price</small>
                    <h5 className="fw-bold mb-0">
                      {car.price} <small className="fw-normal text-muted">/day</small>
                    </h5>
                  </div>
                  <Link to={`/allcars/${car.id}`}>
  <button className="btn btn-primary w-100 rounded-pill mt-auto">
    Car Details <i className="fa-solid fa-arrow-right ms-2"></i>
  </button>
</Link>

                  
                </div>
              </div>
            </div>
          ))}
          {cars.length === 0 && (
            <div className="text-center text-muted">No cars found</div>
          )}
        </div>
      </div>
        <div className="buttonWrap d-flex justify-content-center w-100 mt-2">
          <Link to="/allcars" className=" my-2">

          <button
          className="btn px-4 py-1 fw-bold text-dark"
          style={{ borderRadius: '10px', backgroundColor: 'rgba(32, 35, 38, 0.1)' }}
        >
           Show All Cars <i className="fa-solid fa-arrow-right ms-2"></i>
        </button>
       </Link>
        
      </div>
    </div>
  );
}
