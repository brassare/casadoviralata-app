import { FaFacebook } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaTiktok } from "react-icons/fa6"

const Footer = () => {
  return (
    <footer>
      <h3>Casa do Vira-lata</h3>
      <h4>Siga a gente</h4>
      <div>
        <a>
          <FaFacebook />
        </a>
        <a>
          <FaInstagram />
        </a>
        <a>
          <FaTiktok />
        </a>
      </div>
      <p>&copy; 2025 - Casa do vira-lata</p>
    </footer>
  )
}

export default Footer
