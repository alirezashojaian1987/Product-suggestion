import Product_card from "../product_card/Product_card";
import styles from "./Product_list.module.scss";

export default function Product_list({products,add_to_cart}){
    return(
        <div className={styles.list}>
            {products.map((product)=>(
                <Product_card
                    key={product.id}
                    product={product}
                    add_to_cart={add_to_cart}
                />
            ))}
        </div>
    );
}