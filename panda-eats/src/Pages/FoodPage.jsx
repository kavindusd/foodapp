import React from 'react';
import {useState, useEffect} from 'react';
import axios from 'axios';  
import FoodCard from '../components/FoodCard';

const FoodPage = () =>{

    const [FoodItems, setFoodItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const fetchFoodItems = async () =>{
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

    //grouping fooditems by category
    const groupedFoodItems = FoodItems.reduce((acc, item) => {
        const category = item.category || 'panda meal';
        if(!acc[category]) acc[category] = [];
        acc[category].push(item);
        return acc;
    }, {});

    if(loading) return <div className="text-center my-5"><h1>Loading Menu...</h1></div>;

    return (
        <div className='foods-page-wrapper'>
            <div className="container pt-5">
                <h1 className="text-center fw-bold display-5 mb-5 mt-4">
                Explore Our <span style={{color: '#ff9f43'}}>Menu</span>
                </h1>

                {Object.entries(groupedFoodItems).map(([category, items]) => (
                    <div key={category} className="category-section mb-5" id={category.toLowerCase()}>
                        <h2 className="category-title fw-bold m-0">{category}</h2>
                        <div className="category-line ms-3 flex-grow-1"></div>

                        <div className="row">
                            {items.map((item) => (
                                <FoodCard
                                    key={item._id}
                                    id={item._id}
                                    image={item.image}
                                    name={item.name}
                                    price={item.price}
                                    isAvailable={item.isAvailable}
                                />
                            ))}
                        </div>
                    </div>
                ))}    
            </div>
        </div>
    );
};

export default FoodPage;