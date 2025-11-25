import React, { useState } from 'react'
import './RecipeSubForm.css'

const RecipeSubForm = () => {

    const [recipeData, setRecipeData] = useState({
        title: '',
        desc: '',
        servings: '',
        difficulty: 'default',
        category: 'default',
        cuisineType: 'default',
        image: '',
        ingredients: [{ name: '', qty: '', unit: 'default' }]
    });

    const [errors, setErrors] = useState({});
    const [submittedRecipe, setSubmittedRecipe] = useState(null);

    const validateField = (name, value) => {
        switch (name) {
            case 'title':
                return value.length > 3 ? '' : 'Title must be between 3-50 characters'
            case 'desc':
                return value.length > 10 ? '' : 'Description must be between 10-500 characters';
            case 'servings':
                return value.length > 1 ? '' : 'Enter serving size between 1-20';
            case 'difficulty':
            case 'category':
            case 'cuisineType':
                return value === 'default' ? 'Please choose from dropdown menu' : '';
            case 'image':
                return value.startsWith('http') ? '' : 'Enter a valid URL';
            default:
                return '';
        }
    };

    const validateIngredient = (field, value) => {
        switch (field) {
            case 'name':
                return value.length > 2 ? '' : 'Name must be between 3-50 characters';
            case 'qty':
                return Number(value) > 0.1 ? '' : 'Quantity must be at least 0.1';
            case 'unit':
                return value === 'default' ? 'Please choose from dropdown menu' : '';
            default:
                return '';
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRecipeData(prevData => ({...prevData, [name]: value}));

        const error = validateField(name, value);
        setErrors(prevData => ({...prevData, [name]: error}));
    };

    const handleIngredientChange = (idx, e) => {
        const { name, value } = e.target;

        const updatedIngredients = [...recipeData.ingredients];
        updatedIngredients[idx][name] = value;
        setRecipeData(prev => ({...prev, ingredients: updatedIngredients}));

        const ingredientError = validateIngredient(name, value);
        setErrors(prevData => ({...prevData, [`ingredient-${idx}-${name}`]: ingredientError}))
    };

    const addIngredient = (e) => {
        e.preventDefault();
        setRecipeData(prevData => ({ ...prevData, ingredients: [...prevData.ingredients, {name: '', qty: '', unit: 'default'}]}));
    };

    const removeIngredient = (idx) => {
        const updated = recipeData.ingredients.filter((_, i) => i !== idx);
        setRecipeData(prevData => ({ ...prevData, ingredients: updated}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(recipeData);
        setSubmittedRecipe(recipeData);
        setRecipeData({
            title: '',
            desc: '',
            servings: '',
            difficulty: 'default',
            category: 'default',
            cuisineType: 'default',
            image: '',
            ingredients: [{ name: '', qty: '', unit: 'default' }]
        });
        setErrors({});
    };

    return (
        <div className='container'>
            <h2>Recipe Submission Form</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Recipe Title:</label>
                    <input
                        name="title"
                        type="text"
                        value={recipeData.title}
                        onChange={handleChange}
                        placeholder='Enter recipe title'
                    />
                    <p className="error">{errors.title}</p>
                </div>
                <div>
                    <label>Description:</label>
                    <textarea
                        name="desc"
                        value={recipeData.desc}
                        onChange={handleChange}
                        placeholder='Enter recipe description'
                    />
                    <p className="error">{errors.desc}</p>
                </div>
                <div>
                    <label>Serving Size:</label>
                    <input
                        name="servings"
                        type="number"
                        value={recipeData.servings}
                        onChange={handleChange}
                        placeholder='Enter serving size'
                    />
                    <p className="error">{errors.servings}</p>
                </div>
                <div>
                    <label>Difficulty Level:</label>
                    <select
                        name="difficulty"
                        value={recipeData.difficulty}
                        onChange={handleChange}
                    >
                        <option value="default">Select difficulty level</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>
                    <p className="error">{errors.difficulty}</p>
                </div>
                <div>
                    <label>Category:</label>
                    <select
                        name="category"
                        value={recipeData.category}
                        onChange={handleChange}
                    >
                        <option value="default">Select meal category</option>
                        <option value="appetizer">Appetizer</option>
                        <option value="mainCourse">Main Course</option>
                        <option value="dessert">Dessert</option>
                        <option value="sideDish">Side Dish</option>
                        <option value="beverage">Beverage</option>
                    </select>
                    <p className="error">{errors.category}</p>
                </div>
                <div>
                    <label>Cuisine Type:</label>
                    <select
                        name="cuisineType"
                        value={recipeData.cuisineType}
                        onChange={handleChange}
                    >
                        <option value="default">Select cuisine type</option>
                        <option value="american">American</option>
                        <option value="asian">Asian</option>
                        <option value="italian">Italian</option>
                        <option value="mediterranean">Mediterranean</option>
                        <option value="mexican">Mexican</option>
                        <option value="other">Other</option>
                    </select>
                    <p className="error">{errors.cuisineType}</p>
                </div>
                <div>
                    <label>Image:</label>
                    <input
                        name="image"
                        type="text"
                        value={recipeData.image}
                        onChange={handleChange}
                        placeholder='Enter image URL'
                    />
                    <p className="error">{errors.image}</p>
                </div>
                <div className="ingredient-section">
                    <h3>Ingredients</h3>
                    {recipeData.ingredients.map((ingredient, idx) => (
                        <div key={idx}>
                            <div className='ingredient-row'>
                                <label>Name: </label>
                                <input
                                    name="name"
                                    type="text"
                                    value={ingredient.name}
                                    onChange={(e) => handleIngredientChange(idx, e)}
                                    placeholder='Enter ingredient name'
                                />
                                <p className="error">{errors[`ingredient-${idx}-name`]}</p>
                            </div>
                            <div className='ingredient-row'>
                                <label>Quantity:</label>
                                <input
                                    name="qty"
                                    type="number"
                                    value={ingredient.qty}
                                    onChange={(e) => handleIngredientChange(idx, e)}
                                    placeholder='Enter ingredient quantity'
                                />
                                <p className="error">{errors[`ingredient-${idx}-qty`]}</p>
                            </div>
                            <div className='ingredient-row'>
                                <label>Unit:</label>
                                <select
                                    name="unit"
                                    value={ingredient.unit}
                                    onChange={(e) => handleIngredientChange(idx, e)}
                                >
                                    <option value="default">Select unit</option>
                                    <option value="cups">Cups</option>
                                    <option value="tablespoons">Tablespoons</option>
                                    <option value="teaspoons">Teaspoons</option>
                                    <option value="ounces">Ounces</option>
                                    <option value="pounds">Pounds</option>
                                    <option value="grams">Grams</option>
                                    <option value="pieces">Pieces</option>
                                </select>
                                <p className="error">{errors[`ingredient-${idx}-unit`]}</p>
                            </div>
                            <button onClick={() => removeIngredient(idx)}>Remove Ingredient</button>
                        </div>
                    ))}
                    <button onClick={addIngredient}>Add Ingredient</button>
                </div>
                <button type="submit">Submit Recipe</button>
            </form>
            {submittedRecipe && (
                <div>
                    <h2>Recipe Submitted!</h2>
                    <img src={submittedRecipe.image} alt="recipe" />
                    <h3>{submittedRecipe.title}</h3>
                    <p>{submittedRecipe.desc}</p>
                    <h4>Ingredients:</h4>
                    {submittedRecipe.ingredients.map((ingredient, idx) => (
                        <li key={idx}>
                            {ingredient.name} — {ingredient.qty} {ingredient.unit}
                        </li>
                    ))}
                </div>
            )}
        </div>
    )
}

export default RecipeSubForm;
