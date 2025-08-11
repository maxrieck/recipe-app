import { useState, useEffect } from 'react'
import './App.css'
import MealDetail from './MealDetail'


function App() {
  
  const [meals, setMeals] = useState([])
  const [selectedMeal, setSelectedMeal] = useState(null)


  useEffect(() => {

    const fetchMeals = async () => {
      try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
        const data = await response.json()
        setMeals(data.meals || [])
        console.log("Meal data", data.meals)

      } catch (error) {

        console.log("Error fetching meals", error)

      }
    }

    fetchMeals();
    
  }, [])




  return (
    <div className='app-container'>


      <div className='meal-list'>
        <h2>Recipes</h2>

        <ul>
          {meals.map(meal => (

            <li 
            key={meal.idMeal} 
            className="meal-item"
            onClick={() => setSelectedMeal(meal)}
            >
              {meal.strMeal}
            </li>
            
          ))}
        </ul>

      </div>
      
      <div className="meal-detail">

        { selectedMeal ? (
          <MealDetail meal = {selectedMeal} />
        ) : (
          <p className='fallback-message'>Click a recipe to see details</p>
        ) }

      </div>

    </div>
  )
}

export default App
