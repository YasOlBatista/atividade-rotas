import styles from './Menu.module.css';
import MenuLink from '../MenuLink/MenuLink';
import logo from '../../assets/logo.png';

const Menu = () => {

    return (
        <header className={styles.container}>
            <nav className={styles.navegacao}>
                <img src={logo} alt="Logo"/>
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
        </header>
    )
}

export default Menu;