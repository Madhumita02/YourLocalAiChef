import './css/Body.css';
import { useState } from 'react';
import { IngredientsList } from './IngredientsList.jsx';
import { ClaudeRecipe } from './ClaudeRecipe.jsx';
import {getRecipeFromAi} from '../ai.js';

export function Body() {

    const [ingredient, setIngredient] = useState(["all the main spices", "pasta", "chicken", "tomato paste"]);
    const [recipe, setRecipe] = useState("");

    function formSubmit(formData) {
        const newIngredient = formData.get('ingredient');
        if(!newIngredient.trim()) return;
        setIngredient(prevIngredient => {
            return [...prevIngredient, newIngredient];
        })
    }

    function clickGetRecipe() {
        const result = getRecipeFromAi()
        return setRecipe(result)
    }

    return(
        <main className='main'>

            <form className='form-main' action={formSubmit} >
                <input name='ingredient' className='input-form' type="text" placeholder='add ingredient here'/>
                <button className='button-form'>Add Ingredient</button>
            </form>

            {
                ingredient.length>0 ? 
                    <IngredientsList 
                    ingredient={ingredient}
                    clickGetRecipe={clickGetRecipe}
                    />
                : null
            }

            {recipe ?
                <ClaudeRecipe recipe={recipe}/> : null
            }

        </main>
    )
}