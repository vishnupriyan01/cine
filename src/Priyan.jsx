import { useState } from "react"

function Priyan(props){
     
    const [purchased, setpurchased] = useState(false)
    
    function buymovie(discount){
        console.log(props.name,"Purchased",discount,"% Discount")
        setpurchased(true)
        console.log("purchased")
    }
        return(
        <>
        <div className="raw">
            <img src={props.image}/>
            <p>{props.name}</p>
            <p>{props.price}</p>
            <p>{props.rating}</p>
            <button onClick={()=>buymovie(13)}>BuyIt</button>
            <h3>{purchased ? "PurchasedSuccessfully" : "GetItNow"}</h3>
        </div>
        </>
    )
}

export default Priyan