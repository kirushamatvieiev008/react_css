import { products } from "../../product";
import style from "./ProductCard.module.css";
import clsx from 'clsx';

export const ProductCard = () => {
    // const stockClass = () => {
    //     const res = products.map(item => {
    //         if (item.stock > 5) {
    //             return style.isInStock
    //         }
    //     });
    // }
    return (
        <ul className={style.list}>
            {products.map( item => {
                const getColors = () => {
                    if (item.stock > 5) {
                        return style.isInStock
                    } else if (item.stock > 0) {
                        return style.isNotInStock
                    } else {
                        return style.middle
                    }
                }
                return (
                    <li className={clsx(style.item, getColors())} key={item.id}>
                        <h4>{item.name}</h4>
                        <p>amount {item.stock}</p>
                    </li>
                )
            })}
        </ul>
    )
    
};
