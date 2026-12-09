import React, { useState,useContext, useEffect } from "react";
import PlantForm from "./PlantForm";
import { PlantContext } from "../context/PlantContext";
import { useParams } from "react-router";

function PlantCard() {
  const [inStock, setInStock] = useState(true)
  const [isEditing, setisEditing] = useState(false)
  const [plant,setPlant] = useState({})
  const [name, setName] = useState(plant.name)
  const [image,setImage] = useState(plant.image)
  const [price,setPrice] = useState(plant.price)
  const {id} = useParams()
  

  useEffect(()=>{
    console.log(id,"VALUE OF USEPARAMS HOOK")
    fetch(`https://plantsy-backend.vercel.app/plants/${id}`).then(data=>data.json()).then(data=>setPlant(data))
  },[id])

  const {handleDeletePlant,randomWord,handleUpdatePlant} = useContext(PlantContext)

  async function handleSubmit(event){
      event.preventDefault()
      const updated  = await handleUpdatePlant({...plant, name,image,price})
      if(updated){
        setisEditing(false)
      }
  }

  function handleCancel(){
    setName(plant.name)
    setImage(plant.image)
    setPrice(plant.price)
    setisEditing(false)
  }

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      {/* write my edit form : conditionally rendered = isEditing */}
      {isEditing ? (
          <PlantForm buttonText={"Edit Plant"} plantDetails={plant}/>
          // <form onSubmit={handleSubmit}>
          //   <label>Name 
          //     <input 
          //         type="text"
          //         value={name}
          //         onChange={(event) => setName(event.target.value)}
          //         required
          //     />
          //   </label>
          //   <label>Image URL 
          //     <input 
          //         type="text"
          //         value={image}
          //         onChange={(event) => setImage(event.target.value)}
          //         required
          //     />
          //   </label>
          //  <label>Price 
          //     <input 
          //         type="number"
          //         step="0.01"
          //         value={price}
          //         onChange={(event) => setPrice(event.target.value)}
          //         required
          //     />
          //   </label>
          //   <button type="submit">Update Plant</button>
          //   <button type="button" onClick={handleCancel}>Cancel</button>
          // </form>

      ) : (
       <>
           <h4>{plant.name}</h4>
           <p>Price: {plant.price}</p>
           <button type="button" onClick={() => setisEditing(true)}>Edit</button>
       </>

      )}

      {/* delete button */}
      <button type="button" onClick={() => handleDeletePlant(plant.id)}>Delete</button>
  
      {inStock ? (
        <button className="primary" onClick={() => setInStock(false)}>In Stock</button>
      ) : (
        <button>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;
