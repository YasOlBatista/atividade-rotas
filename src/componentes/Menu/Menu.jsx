import styles from './Menu.module.css';
import MenuLink from '../MenuLink/MenuLink';
import logo from '../../assets/logo.png';

const Menu = () => {

    return (
        <header className={styles.container}>
            <img src={logo} alt="Logo"/>
            <nav className={styles.navegacao}>
                <MenuLink to = "/">
                    Início
                </MenuLink>
                <MenuLink to = "/projetos">
                    Projetos
                </MenuLink>
                <MenuLink to = "/contatos">
                    Contatos
                </MenuLink>
            </nav>
            <i class="fa-solid fa-circle-user"></i>
        </header>
    )
}

export default Menu;