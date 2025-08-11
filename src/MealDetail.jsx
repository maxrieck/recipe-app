import React from 'react'
import './MealDetail.css'


const MealDetail = ({ meal }) => {


    if (!meal) return null;


    function filterIngredients(meal) {
        const ingredients = [];

        for (let i = 1; i <= 20; i++) {
            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim() !== '') {
                ingredients.push(`${measure} ${ingredient}`.trim());
            }
        }

        return ingredients;
    }

    const ingredients = filterIngredients(meal)


    return (

        <div className='recipe-card'>
            <h2>{meal.strMeal}</h2>
            <p className='recipe-category'>Category: {meal.strCategory}</p>
            <img src={meal.strMealThumb} alt="" />

            <h3>Ingredients</h3>

            <ul >
                {ingredients.map((ingredient, index) => (
                    <li key={index} className='ingredients' >{ingredient}</li>
                ))}


            </ul>


            <h3>Recipe</h3>
            <p>{meal.strInstructions}</p>


        </div>

    )
}

export default MealDetail