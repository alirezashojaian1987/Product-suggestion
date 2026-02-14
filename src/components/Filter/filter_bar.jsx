import styles from "./Filter_bar.module.scss";

export default function Filter_bar({
    categories,
    selected_category,
    set_sel_cat,

}){
    return(
        <div className={styles.filter_bar}>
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
    );
}