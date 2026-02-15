import styles from "./Search_bar.module.scss";

export default function Search_bar({search,set_search}){
    return(
        <div className={styles.search}>
            <input
                type="text"
                placeholder="Product's name..."
                value={search}
                onChange={(e)=>set_search(e.target.value)}
            />
        </div>
    );
}