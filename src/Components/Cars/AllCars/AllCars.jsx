import React, { useState, useEffect } from "react";
import axios from "axios";

import Car1 from "../../../assets/Images/image14.png";
import Car2 from "../../../assets/Images/image15.png";
import Car3 from "../../../assets/Images/image16.png";
import Car4 from "../../../assets/Images/image17.png";
import Pagination from "../../Pagination/Pagination";
import Loading from "../../Loading";
import { Link } from "react-router-dom";

export default function AllCars() {
  const Images = [Car1, Car2, Car3, Car4];
const [cars, setCars] = useState([]);
const [currentPage, setCurrentPage] = useState(1);
const carsPerPage = 12;
const totalPages = Math.ceil(cars.length / carsPerPage);
  let [loading, setLoading] = useState(true);


const indexOfLastCar = currentPage * carsPerPage;
const indexOfFirstCar = indexOfLastCar - carsPerPage;
const currentCars = cars.slice(indexOfFirstCar, indexOfLastCar);

  let getCars = async () => {
    try {
        setLoading(true);
      let response = await axios.get("https://myfakeapi.com/api/cars/");
      setCars(response?.data?.cars);
    } catch (error) {
      console.error(error);
    }
    finally {
        setLoading(false)
    }
  };

  useEffect(() => {
    getCars();
  }, []);

 

  return (
   <>
    <div className="buttonWrap d-flex justify-content-center w-100 mt-5">
        <button className="btn   px-4 py-1 fw-bold text-primary  " style={{ borderRadius: '10px', backgroundColor: 'rgba(21, 114, 211, 0.1)'  }}>
        POPULAR RENTAL DEALS
    </button>

    
       </div>
       <div className="title d-flex justify-content-center w-100 mt-3 text-center">
        <h2>Most popular cars rental deals</h2>
      </div>
   {loading ? (
        <div className="d-flex justify-content-center align-items-center vh-100">
          <Loading/>
        </div>
      ): (
    <div className="container mt-5">
     <div className="row align-items-stretch">
  {currentCars.map((car, index) => (
    <div className="col-md-3 mb-4" key={car.id}>
      <div className="card shadow-sm border-1 rounded-4 p-3 h-100 d-flex flex-column">
        <img
          src={Images[index % Images.length]}
          className="card-img-top img-fluid"
          alt={car.car}
          style={{ objectFit: "cover", }} 
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title fw-bold">
            {car.car} {car.car_model}
          </h5>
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
</div>


<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={(page) => setCurrentPage(page)}
/>

    
    </div>) }
    </>

  );

}
