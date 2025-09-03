import { Link } from "react-router-dom"
import { IoAddCircleSharp } from "react-icons/io5"
const ListarPet = () => {
  return (
    <section>
      <div>
        <h1>Listar Pets</h1>
        <div>
          <Link to="/adocao">
            <IoAddCircleSharp />
          </Link>
        </div>
      </div>

    </section>
  )
}

export default ListarPet
