import styles from "./Filter_bar.module.scss";

export default function Filter_bar({
    categories,
    selected_category,
    set_sel_cat,
    min_price,
    set_min,
    max_price,
    set_max,

}){
    return(
        <div className={styles.filter_bar}>
            <div className={styles.categories}>
                {categories.map((category)=>(
                    <button
                        key={category}
                        onClick={()=>set_sel_cat(category)}
                        className={selected_category===category?`${styles.button} ${styles.active}`:styles.button}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className={styles.filter_price}>
                <input
                    type="number"
                    placeholder="Min"
                    value={min_price}
                    onChange={(e)=>set_min(Number(e.target.value))}
                />

                <input
                    type="number"
                    placeholder="Max"
                    value={max_price}
                    onChange={(e)=>set_max(Number(e.target.value))}
                />
            </div>
        </div>
    );
}