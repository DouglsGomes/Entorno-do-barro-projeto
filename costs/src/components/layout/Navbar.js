import {Link} from 'react-router-dom'
import Container from './Container'
import styles from './Navbar.module.css'
import logo from '../img/logo.jpg'

function Navbar(){
    return (
        <nav>
            <Container>
                <link to="/"><img src={logo} alt="costs" /></link>
                <Link to="/">Home</Link>
                <Link to="/prompts">Prompts</Link>
                <Link to="/negocios">Negocios</Link>
                <Link to="/aulas">Aulas</Link>
            </Container>
      </nav>
    )
} 

export default Navbar