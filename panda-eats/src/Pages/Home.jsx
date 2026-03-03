import React from 'react';
import Descriptions from '../components/Description';
import HeroImage from '../components/HeroImage';
import FoodSection from '../components/FoodSection';

const Home = () => (
  <>
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-lg-5">
          <Descriptions />
        </div>
        <div className="col-lg-7">
          <HeroImage />
        </div>
      </div>
    </div>
    <FoodSection />
  </>
);

export default Home;
