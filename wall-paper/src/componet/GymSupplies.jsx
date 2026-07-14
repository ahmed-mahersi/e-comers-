\import axios from "axios"
import { useState, useEffect } from "react"
import GymSuppliesCard from "./GymSuppliesCard"

export default function GymSupplies() {

  const [gymSupplies, setGymSupplies] = useState([])

  const getGymSupplies = async () => {
    try {
      const response = await axios.get('https://6a55fb01b17de7bebbdda465.mockapi.io/products')
      setGymSupplies(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => { getGymSupplies() }, [])

  return (
    <div className="gymSupplies-grid">
      {gymSupplies.map((item) => (
        <GymSuppliesCard item={item} key={item.id} getGymSupplies={getGymSupplies} />
      ))}
    </div>
  )
}