import React, { useState } from "react"
import axios from "axios"

export default function GymSuppliesCard({ item, getGymSupplies }) {
  const [newDescription, setNewDescription] = useState(item.description)
  const [update, setUpdate] = useState(false)

  const deleteGymSupply = async (id) => {
    try {
      await axios.delete(`https://6a55fb01b17de7bebbdda465.mockapi.io/products/${id}`)
      getGymSupplies()
    } catch (error) {
      console.log(error)
    }
  }

  const updating = async (id) => {
    try {
      await axios.put(`https://6a55fb01b17de7bebbdda465.mockapi.io/products/${id}`, {
        description: newDescription
      })
      setUpdate(false)
      getGymSupplies()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="gymSupplies-card">
      <h3>name : {item.name}</h3>
      <img src={item.image} alt="gym supplies" />

      {update ? (
        <>
          <input
            type="text"
            placeholder="type the new description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
          <button onClick={() => updating(item.id)}>save</button>
        </>
      ) : (
        <>
          <p>description : {item.description}</p>
          <button onClick={() => setUpdate(true)}>update</button>
        </>
      )}

      <button onClick={() => deleteGymSupply(item.id)}>Delete</button>
    </div>
  )
}