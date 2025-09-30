import {ReactComponent as ArrowRight} from "../../assets/icons/arrow_right.svg"
import styes from "./card.module.css"

const Card = ({ product }) => {

  const formatUZS = (num) => {
    return num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
  }

  return (
    <div className={styes.card}>
      <div className={styes.img_wrapper} style={{ justifyContent: product.center ? "center" : "flex-end" }}>
        {
          product.discount && <span className={styes.discount}>Скидка</span>
        }
        <img src={product?.image} alt={product.title} />
      </div>
      <div className={styes.card_bottom}>
        <div className={styes.info}>
          <h4 className={styes.title}>{product.title}</h4>
          <div className={styes.price}>
            <p>{formatUZS(product.price)}</p>
            {
              product.oldPrice && <span>{formatUZS(product.oldPrice)}</span>
            }
          </div>
        </div>
        <div className={styes.arrow}>
        <ArrowRight />
        </div>
      </div>
    </div>
  )
}

export default Card