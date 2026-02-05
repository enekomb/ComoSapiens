import { Link } from "react-router-dom";
import "./styles/next-prev.css"


function Drinks({total, product, sales, setSales, aSelected, setASelected}) {
    
    function setTotalPrice(e ,i){
        let array = {...aSelected};
        if(array[i] === false){
            array[i] = true
        } else {
            array[i] = false
        }
        setASelected(array)
        let obj = {...sales};
        if(obj.drinks===undefined){
            obj.drinks = [{id: e.id, name: e.name, price: e.price, img: e.img}]
        } else {
            let foundPosition = -1;
            obj.drinks.forEach((element, i) => {
                if(element.name === e.name){
                    foundPosition = i
                }
            });

            if (foundPosition !== -1){
                obj.drinks.splice(foundPosition, 1)
            } else {
                obj.drinks.push({id: e.id, name: e.name, price: e.price, img: e.img})
            }
        }
       
        setSales(obj);

    }
    return (
        <>
        <h2 className="title">CHOOSE ALL THE DRINKS YOU WANT</h2>
            <div className="container">
                {product.map((e,i) => {
                    
                    return (

                        <div key={e.id} onClick={()=>setTotalPrice(e,i)} className="cards" style={aSelected[i] === true ? {backgroundColor: "blue"}: {}}>
                            <img src={e.img} alt={e.name} />

                            <h2>{e.name}</h2>
                            <p>{e.price}€</p>
                        </div>

                    )
                })}</div>
            <div className="Bt">
                <Link to="/toppings"> <input className="move" type="submit" name="boton" value="Back"/> </Link>
                <h3>TOTAL: {total}€</h3>
                <Link to="/sales"> <input className="move" type="submit" name="button" value="Next"/> </Link>
            </div>
        </>
    );
}

export default Drinks;