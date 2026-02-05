import {Link} from "react-router-dom";
import "./styles/order.css"

function Order(){
    return(
<>
<div className="init">
        <img src= "https://cdn.discordapp.com/attachments/898476027913859132/916029646066286632/Burgerlinea_Snackbar_Logo.png" alt="Burgerlinea Snackbar Logo" />
    <span><Link to="/bread"></Link></span>
    </div>
    </>
   )

}

export default Order;