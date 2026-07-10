import React from "react";
import {useLocation,useNavigate} from "react-router-dom";
import { useDispatch } from "react-redux";
import { useGetRecipesQuery } from "../../store/api/apiSlice";
import { addDishOrder } from "../../store/tablesSlice";
import './menu.scss';

const MenuPage = ()=>{
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    //  get table id ,if we came to table page
    const fromTableId = location.state?.fromTableId;
    
    // get dishes
    const {data,isLoading,isError} = useGetRecipesQuery();

    const handleAddOrder = (dish) =>{
        console.log(fromTableId);
        
        if(!fromTableId){
            alert('Pleace select the table first ')
            navigate('/');
            return;
        }

        const calculatedPrice = Math.round(dish.caloriesPerServing / 4) || 10;

        dispatch(addDishOrder({
            tableId:fromTableId,
            dish:{
                id:dish.id,
                name:dish.name,
                price:calculatedPrice,
                image:dish.image,
            }
        }));
        alert(`Added dish ${dish.name} order table №${fromTableId}`)
    }
    
    if(isLoading) return <div className="loading">Загрузка меню ресторана...</div>;
    if(isError) return <div className="error">Не удалось загрузить меню</div>;

    return (
        <div className="menu-page">
            <div className="menu-header">
                <h1>Resaurant menu</h1>
                <p>Total positions {data.recipes.length}</p>
            </div>

            <div className="menu-grid">
                {data.recipes.map((recipe)=>{
                    const generatedPrice = Math.round(recipe.caloriesPerServing / 4);

                    return <div key={recipe.id} className = "menu-card">
                        <div className="card-image">
                            <img src={recipe.image} alt={recipe.name} />
                            <span className="cuisine-badge">{recipe.cuisine}</span>
                        </div>
                        <div className="card-content">
                            <h3>{recipe.name}</h3>

                            <div className="recipe-details">
                                <span>⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                                <span>🔥 {recipe.caloriesPerServing} ccal</span>
                            </div>
                            <div className="card-footer">
                                <span className="price">{generatedPrice} $</span>
                                <button onClick={()=>handleAddOrder(recipe)} className="btn-add-to-order">+</button>
                            </div>
                        </div>
                    </div> 
                })}
            </div>
        </div>
    )
}

export default MenuPage;