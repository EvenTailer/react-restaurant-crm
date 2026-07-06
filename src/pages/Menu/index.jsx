import React from "react";
import { useGetRecipesQuery } from "../../store/api/apiSlice";
import './menu.scss';

const MenuPage = ()=>{
    const {data,isLoading,isError} = useGetRecipesQuery();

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
                    const generatedPrice = Math.round(recipe.caloriesPerServing / 1.5);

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
                                <button className="btn-add-to-order">+</button>
                            </div>
                        </div>
                    </div> 
                })}
            </div>
        </div>
    )
}

export default MenuPage;