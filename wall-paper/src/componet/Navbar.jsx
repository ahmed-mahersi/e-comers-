import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <Link to={'/'}>Gym Supplies</Link>
      <Link to={'/Create'}>Create Gym Supplies</Link>
    </nav>
  )
}