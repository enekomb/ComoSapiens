import { Link } from "react-router-dom";
import "./styles/next-prev.css"


function Meat({total, product, sales, setSales}) {
  
    // {bread:{},meat:{},toppings:[],drinks:[]}
    function setTotalPrice(e){
        let obj = {...sales};
        obj.meat = {id: e.id, name: e.name, price: e.price, img: e.img}
        setSales(obj);

    }
    return (
        <>
        <h2 className="title">CHOOSE A TYPE OF MEAT</h2>
            <div className="container">
                {product.map((e) => {
                    return (

                        <div key={e.id} onClick={()=>setTotalPrice(e)} className="cards"  style={sales.meat!==undefined && e.name === sales.meat.name ? {backgroundColor: "blue"}: {}}>
                            <img src={e.img} alt={e.name}/>

                            <h2>{e.name}</h2>
                            <p>{e.price}€</p>
                        </div>

                    )
                })}
            </div>
            <div className="Bt">
                <Link to="/bread"> <input className="move" type="submit" name="boton" value="Back"/> </Link>
                <h3>TOTAL: {total}€</h3>
                <Link to="/toppings"> <input className="move" type="submit" name="button" value="Next"/> </Link>
            </div>
        </>
    );
}

export default Meat;