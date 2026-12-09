import { useId,useState, useRef,useEffect, useContext } from "react"
import { PlantContext } from "../context/PlantContext"
import { useNavigate } from "react-router"

function PlantForm({buttonText,plantDetails={}}){

    const [name, setName] = useState(plantDetails.name||"")
    const [image,setImage] = useState(plantDetails.image||"")
    const [price, setPrice] = useState(plantDetails.price||"")
    const[id,setId] = useState(plantDetails.id)
    const navigator = useNavigate()


    const nameInputRef = useRef(null)
    const buttonRef = useRef(null)

    const {handleUpdatePlant, handleAddPlant} = useContext(PlantContext)


    // useEffect(()=>{
    //     if(buttonText == "Edit Plant"){
    //     console.log(buttonRef.current)
    //     buttonRef.current.disabled = true
    // }
    // },[])

    function handleFormSubmit(e){
        e.preventDefault()
        buttonText == "Add Plant" ? handleAddPlant({name,image,price}) : handleUpdatePlant({name,image,price,id})
        navigator('/plants')
    }

    // console.log(nameInputRef.current) //object {current: Current value of Ref}


    const nameInputId = useId()
    const imageInputId = useId()
    const priceInputId = useId()
    return(
        <div>
            <h1>Add Plant Form</h1>
            <form onSubmit={handleFormSubmit}>
                 <label htmlFor={nameInputId}>Name 
              <input 
                  type="text"
                  id={nameInputId}
                  required
                  value={name}
                  onChange={(event)=>setName(event.target.value)}
                  ref={nameInputRef}
              />
            </label>
            <label htmlFor={imageInputId}>Image URL 
              <input 
                  type="text"
                  required
                  value={image}
                  onChange={(event)=>setImage(event.target.value)}
                  id={imageInputId}
              />
            </label>
           <label htmlFor={priceInputId}>Price 
              <input 
                  type="number"
                  required
                  value={price}
                  onChange={(event)=>setPrice(event.target.value)}
                  id={priceInputId}
              />
            </label>
            <button type="submit" ref={buttonRef}>{buttonText}</button>
            {/* <button type="button" onClick={handleCancel}>Cancel</button> */}
            </form>
        </div>
    )
}
export default PlantForm