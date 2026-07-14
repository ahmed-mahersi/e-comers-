import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function CreateGymSupplies() {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [image, setImage] = useState('')
  const [description, setDescription] = useState('')

  const createGymSupplies = async (e) => {
    e.preventDefault()

    try {
      await axios.post('https://6a55fb01b17de7bebbdda465.mockapi.io/products', {
        name: name,
        image: image,
        description: description
      })

      navigate('/')

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <form onSubmit={createGymSupplies}>

        <input
          type="text"
          placeholder='type the name ...'
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder='type the link of image'
          value={image}
          onChange={e => setImage(e.target.value)}
        />

        <input
          type="text"
          placeholder='type the description'
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button type="submit">Create</button>

      </form>
    </div>
  )
}