import styles from "./Product_card.module.scss";

export default function Product_card({product,add_to_cart}){
    return(
        <div className={styles.card}>
            <img
                src={product.image}
                alt={product.title}
                className={styles.image}
            />

            <h2 className={styles.title}>{product.title}</h2>

            <p className={styles.price}>{product.price}$</p>

            <button
                className={styles.button}
                onClick={()=>add_to_cart(product)}
            >
                Add to cart
            </button>
        </div>
    );
}