import Product_card from "../product_card/product_card";
import styles from "./Product_list.module.scss";

export default function Product_list({products}){
    return(
        <div className={styles.list}>
            {products.map((product)=>(
                <Product_card key={product.id} product={product}/>
            ))}
        </div>
    );
}