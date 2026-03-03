import React from 'react';
import {useState , useEffect} from 'react';
import axios from 'axios';
import FoodCard from './FoodCard';

const FoodSection = () => {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchFoodItems = async () => {
      try{
        const response = await axios.get('http://localhost:5000/api/foods');
        setFoodItems(response.data);
        setLoading(false);
      }
      catch(error){
        console.error('Error fetching food items:', error);
        setLoading(false);
      }
    };
    fetchFoodItems();
  },[]);

  if(loading){
    return <div className="container my-5 text-center">Loading...</div>;
  }

  return (
    <section className="container my-5 py-5">
      <h2 className="fw-bold mb-4 text-uppercase letter-spacing">Featuring</h2>
      <div className="row">
        {foodItems.map(item => (
          <FoodCard 
            key={item._id} 
            id={item._id}
            name={item.name} 
            price={item.price} 
            image={item.image} 
            isAvailable={item.isAvailable}
          />
        ))}
      </div>
    </section>
  );
};

export default FoodSection;

