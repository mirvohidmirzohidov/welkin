import styles from "./Footer.module.css"
import { ReactComponent as CircularArrow } from "../../assets/icons/circular_arrow_black.svg"
import { ReactComponent as Logo } from "../../assets/icons/logo.svg"
import { ReactComponent as InstagramIcon } from "../../assets/icons/instagram.svg"
import { ReactComponent as FacebookIcon } from "../../assets/icons/facebook.svg"
import { useState } from "react"
import { Link } from "react-router-dom"

const Footer = () => {
    const [name, setName] = useState("")
    const [phone, setPhone] = useState("")

    return (
        <div className={styles.footer}>
            <div className={styles.consultation}>
                <div className={styles.left}>
                    <h3 className={styles.title}>Ваш нужна консультация?</h3>
                    <form>
                        <input onChange={(e) => setName(e.target.value)} type="text" placeholder="Имя*" />
                        <input onChange={(e) => setPhone(e.target.value)} type="text" placeholder="Номер телефон*" />
                    </form>
                </div>
                <div className={styles.right}>
                    <p>Мы с гордостью предлагаем широкий
                        ассортимент оборудования,обеспечивающего комфортный
                        микроклимат в любом пространстве
                        от уютного дома до масштабного
                        коммерческого объекта.
                    </p>
                    <CircularArrow />
                </div>
            </div>
            <div className={styles.footer_left}>
                <p>Специалисты Midea создают эффективные климатические системы, способные обеспечивать</p>
                <h3>Сотрудничайте с лучшими на рынке!</h3>
                <a href="/"><Logo /></a>
            </div>
            <div className={styles.footer_right}>
                <div className={styles.socials}>
                    <Link to={"https://instagram.com"}><InstagramIcon /></Link>
                    <Link to={"https://instagram.com"}><FacebookIcon /></Link>
                    <Link to={"https://instagram.com"}><FacebookIcon /></Link>
                </div>
                <p className={styles.text}>&copy; Logo Все права защищены</p>
                <div className={styles.links}>
                    <Link to={"/"}>Кондиционеры</Link>
                    <Link to={"/"}>Чайники</Link>
                    <Link to={"/"}>Вентиляция</Link>
                    <Link to={"/"}>Чиллеры</Link>
                    <Link to={"/"}>Очистители</Link>
                    <Link to={"/"}>Контакты</Link>
                </div>
            </div>
        </div>
    )
}

export default Footer