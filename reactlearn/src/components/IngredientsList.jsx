import './css/IngredientsList.css';

export function IngredientsList(props) {

    const ingredientsDisplay = props.ingredient.map(eachIngredient => {
                    return <li key={eachIngredient}>{eachIngredient}</li>
                })

    return(

            <section 
                className='section-main'>
                <div className='div-ingredients'>
                    <h2 className='h2-main'>Ingredients we have:</h2>
                    <ul>
                        {ingredientsDisplay}
                    </ul>
                </div>
            
                {ingredientsDisplay.length > 3 ?

                <div className='getrecipe'>
                    <div className='recipebox'>
                        <div className='innerdiv'>
                            <h4>Let's summon a recipe</h4 >
                            <p>Generate a recipe from your list of ingredients</p>
                        </div>
                        <button onClick={props.clickGetRecipe}>Get a recipe</button>
                    </div>
                </div> : null}
            </section>

    )
}