import reactIcon from "../assets/hero.png"
import s from "./Card.module.css"

export default function Card(){
    return(
        <div className={s.card}>
            <img src={reactIcon}/>
            <p>ПРИКОЛЬНАЯ КАРТИНОЧКА</p>
        </div>
    )
}