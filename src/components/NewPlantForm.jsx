import React, { useState } from "react";

function NewPlantForm({onAddPlant}) {
  const [name, setName] = useState("")
  const [image,setImage] = useState("")
  const [price, setPrice] = useState("")

  function handleSubmit(event){
    event.preventDefault()
    // create the object body for the new plant 
    const newPlant = {
      name,
      image,
      price,
    }
    fetch("https://plantsy-backend.vercel.app/plants",{
      method: "POST",
      headers: {
  "Content-Type": "application/json"
               },
      body: JSON.stringify(newPlant)
    })
    .then((response) => response.json())
    .then((plant) => onAddPlant(plant))

    //reset form 
    setName("")
    setImage("")
    setPrice("")
  }
  
  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Plant name" value={name} 
        onChange={(event) => setName(event.target.value)} />
        <input type="text" name="image" placeholder="Image URL" value={image} 
        onChange={(event) => setImage(event.target.value)} />
        <input type="number" name="price" step="0.01" placeholder="Price" value={price} 
        onChange={(event) => setPrice(event.target.value)} />
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
