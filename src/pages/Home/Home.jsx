import category_img1 from "../../assets/images/categories_img1.png"
import category_img2 from "../../assets/images/categories_img2.png"
import category_img3 from "../../assets/images/categories_img3.png"
import category_img4 from "../../assets/images/categories_img4.png"
import chief_img from "../../assets/images/chief.png"
import offers_data from "../../data/offers.json"
import products from "../../data/products.json"
import Card from "../../components/Card/Card"
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet"
import 'leaflet/dist/leaflet.css';
import L from "leaflet";
import styles from "./Home.module.css"

import { ReactComponent as ArrowRight } from "../../assets/icons/arrow_right.svg"
import { ReactComponent as CircularArrow } from "../../assets/icons/circular_arrow.svg"
import { ReactComponent as Signature } from "../../assets/icons/signature.svg"
import { ReactComponent as Partner } from "../../assets/icons/partner.svg"
import { ReactComponent as AdvantagesIcon1 } from "../../assets/icons/verify.svg"
import { ReactComponent as AdvantagesIcon2 } from "../../assets/icons/like.svg"
import { ReactComponent as AdvantagesIcon3 } from "../../assets/icons/bubble.svg"
import { ReactComponent as PhoneIcon } from "../../assets/icons/phone.svg"

const categories = [
    { id: 1, title: "Сплит системы", img: category_img1 },
    { id: 2, title: "Колонные кондиционеры", img: category_img2 },
    { id: 3, title: "Кассетные кондиционеры", img: category_img3 },
    { id: 4, title: "Канальные кондиционеры", img: category_img4 }
];

const Home = () => {
    return (
        <div className={styles.home}>
            <div className={styles.hero}>
                <h1>Порадуйте себя новинками</h1>
            </div>
            <div className={styles.wrapper}>
                <div className={styles.categories}>
                    {
                        categories.map((category, index) => (
                            <div key={index} className={styles.category}>
                                <img src={category.img} alt={category.title} />
                                <div className={styles.category_info}>
                                    <h4>{category.title}</h4>
                                    <ArrowRight />
                                </div>
                            </div>
                        ))
                    }
                </div>

                <div className={styles.offers}>
                    <h2 className={styles.title}>Выгодные предложения</h2>
                    <div className={styles.cards}>
                        {
                            offers_data.map(item => (
                                <Card key={item.id} product={item} />
                            ))
                        }
                    </div>
                </div>

                <div className={styles.new_products_section}>
                    <div className={styles.top}>
                        <h1 className={styles.title}>Порадуйте себя новинками</h1>
                        <p className={styles.subtitle}>Ataman создаёт пространство, где комфорт и технологии работают на вас.</p>
                    </div>
                    <div className={styles.bottom}>
                        <ul>
                            <li>Каждый день ваш комфорт зависит от правильного климата. <br /> Быстрое охлаждение и обогрев Интеллектуальный контроль и точная настройка Экономия энергии без потери мощности</li>
                        </ul>
                        <CircularArrow />
                    </div>
                </div>

                <div className={styles.products}>
                    <h2 className={styles.title}>Наша продукция</h2>
                    <div className={styles.cards}>
                        {
                            products.map(product => (
                                <Card key={product.id} product={product} />
                            ))
                        }
                    </div>
                    <div className={styles.button_wrapper}>
                        <button className={styles.more_button}>Посмотреть ещё <span><ArrowRight /></span></button>
                    </div>
                </div>

                <div className={`${styles.new_products_section} ${styles.new_products_section2}`}>
                    <div className={styles.content}>
                        <div className={styles.texts}>
                            <h1 className={styles.title}>Порадуйте себя новинками</h1>
                            <p className={styles.subtitle}>Ataman создаёт пространство, где комфорт и технологии работают на вас.</p>
                        </div>
                        <CircularArrow />
                    </div>
                </div>

                <div className={styles.about_section}>
                    <div className={styles.left}>
                        <h1 className={styles.title}>Welkin­ – надёжный поставщик
                            климатических систем в Узбекистане.</h1>
                        <p className={styles.info}>Мы с гордостью предлагаем широкий
                            ассортимент оборудования,обеспечивающего комфортный
                            микроклимат в любом пространстве
                            от уютного дома до масштабного
                            коммерческого объекта.
                            Специалисты Midea создают эффективные климатические системы,
                            способные обеспечивать приятную прохладу в жару и стабильное тепло
                            в холодное время года. <br /><br /> C гордостью предлагаем широкий
                            ассортимент оборудования,обеспечивающего комфортный
                            микроклимат в любом пространстве
                            от уютного дома до масштабного
                            коммерческого объекта.
                        </p>
                        <div className={styles.left_bottom}>
                            <Signature />
                            <button><CircularArrow /> Подробнее</button>
                        </div>
                    </div>
                    <div className={styles.right}>
                        <img src={chief_img} alt="chif image" />
                    </div>
                </div>

                <div className={styles.partners}>
                    <div className={styles.top}>
                        <h2 className={styles.title}>С кем мы сотрудничаем</h2>
                        <p>C гордостью предлагаем широкий
                            ассортимент <br /> оборудования,обеспечивающего комфортный-</p>
                    </div>
                    <div className={styles.logos}>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                        <div className={styles.item}><Partner /></div>
                    </div>
                </div>

                <div className={styles.advantages}>
                    <div className={styles.texts}>
                        <h2 className={styles.title}>Почему мы?</h2>
                        <p className={styles.subtitle}>Мы -команда настоящих профессионалов с серьёзным отношением к своему делу. Наши клиенты <span>становятся нашими хорошими друзьями</span>, после первого крутого обслуживания.</p>
                    </div>
                    <div className={styles.cards}>
                        <div className={styles.card}>
                            <div className={styles.icon}><AdvantagesIcon1 /></div>
                            <h4 className={styles.title}>Лидер в сфере</h4>
                            <p className={styles.info}>Мы -команда настоящих профессионалов с серьёзным отношением к своему делу.</p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}><AdvantagesIcon2 /></div>
                            <h4 className={styles.title}>Лидер в сфере</h4>
                            <p className={styles.info}>Мы -команда настоящих профессионалов с серьёзным отношением к своему делу.</p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}><AdvantagesIcon1 /></div>
                            <h4 className={styles.title}>Лидер в сфере</h4>
                            <p className={styles.info}>Мы -команда настоящих профессионалов с серьёзным отношением к своему делу.</p>
                        </div>
                        <div className={styles.card}>
                            <div className={styles.icon}><AdvantagesIcon3 /></div>
                            <h4 className={styles.title}>Лидер в сфере</h4>
                            <p className={styles.info}>Мы -команда настоящих профессионалов с серьёзным отношением к своему делу.</p>
                        </div>
                    </div>
                </div>

                <div className={styles.location}>
                    <h2 className={styles.title}>Где мы находимся?</h2>
                    <div className={styles.location_item}>
                        <div className={styles.map}>
                            <MapContainer
                                center={[41.311081, 69.240562]}
                                zoom={17}
                                style={{ height: "100%", width: "100%" }}
                            >
                                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png">
                                    <Marker position={[41.3385, 69.3344]}>
                                        <Popup>
                                            Toshkent Teleminora
                                        </Popup>
                                    </Marker>
                                </TileLayer>
                            </MapContainer>
                        </div>
                        <div className={styles.contact}>
                            <h3 className={styles.title}>Контакты</h3>
                            <a href="tel:+998999999999" className={styles.contact_item}>
                                <div className={styles.left}><PhoneIcon /></div>
                                <div className={styles.right}>
                                    <span>Номер телефона</span>
                                    <p>+998 99 999 99 99</p>
                                </div>
                            </a>
                            <div className={styles.contact_item}>
                                <div className={styles.left}></div>
                                <div className={styles.right}>
                                    <span>Местонахождение</span>
                                    <p>Адрес</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home