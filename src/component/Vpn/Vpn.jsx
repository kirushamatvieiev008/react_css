// import "./Vpn.css";
import style from "./Vpn.module.css";
export const Vpn = ({test}) => {
    return (
        <ul>
            {test.map(item => {
                return (
                <li key={item.id}>
                    <h3 className={style.title}>{item.name}</h3>
                    <p className={style.country}>country: {item.country}</p>
                    <p>rating: {item.rating}</p>
                    <p>price: {item.pricePerMonth}</p>
                    <p>amount of servwwrs: {item.servers}</p>
                    <p className={item.freeTrial ? "free" : "notFree"}>{item.freeTrial ? "free to use" : "not free to use"}</p>
                </li>
            )
            })}
        </ul>
    )
}