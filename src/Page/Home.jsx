import React from 'react';
import LaptopCards from "../Components/Laptopcards";
import DesktopsCards from "../Components/Desktopscards";
import GamingCards from "../Components/Gamingcards";
import PhoneCards from "../Components/Phonecards";
import Clear from "../Components/Clear";





const Home = () => {
  return (
    <>
      
    <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="src/assets/img/slide1.png " className="d-block w-100" alt="Slide" />
        
        </div>

        <div className="carousel-item">
            <img src="src/assets/img/slide3.png" className="d-block w-100" alt="Slide 2" />
            
          </div>

           <div className="carousel-item">
            <img src="src/assets/img/slide2.png" className="d-block w-100" alt="Slide 2" />
        
          </div>

      </div>

    
      <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
 


      <LaptopCards />
      <DesktopsCards />
      <GamingCards />
      <PhoneCards />
      <Clear />



    </>
  );
};

export default Home;
