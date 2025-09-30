import styles from "./Navbar.module.css"
import { ReactComponent as Logo } from "../../assets/icons/logo.svg"
import { ReactComponent as PhoneIcon } from "../../assets/icons/phone.svg"
import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <div className={styles.navbarWrapper}>
            <div className={styles.navbar}>
                <div className={styles.flex}>
                    <div className={`${styles.links} ${styles.flex}`}>
                        <Link to={"/your_link"}>Кондиционеры</Link>
                        <Link to={"/your_link"}>Вентиляция</Link>
                        <Link to={"/your_link"}>Очистители</Link>
                        <Link to={"/"}><Logo /></Link>
                        <Link to={"/your_link"}>Чайники</Link>
                        <Link to={"/your_link"}>Чиллеры</Link>
                        <Link to={"/your_link"}>Контакты</Link>
                    </div>
                </div>
                <div className={styles.flex}>
                    <div className={`${styles.flex} ${styles.phone_number}`}>
                        <PhoneIcon />
                        <p>+998 99 999 99 99</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar