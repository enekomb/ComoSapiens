import { Link } from "react-router-dom";
import "./styles/next-prev.css"
import { useState, useEffect } from "react";

function Toppings({total, product, sales, setSales, selected, setSelected}) {

    // {bread:{},meat:{},toppings:[],drinks:[]}
    function setTotalPrice(e, i){
        let array = {...selected};
        if(array[i] == false){
            array[i] = true
        } else {
            array[i] = false
        }
        setSelected(array)
        let obj = {...sales};
        if(obj.toppings==undefined){
            obj.toppings = [{name: e.name, price: e.price, img: e.img}]
        } else {
            let foundPosition = -1;
            obj.toppings.forEach((element, i) => {
                if(element.name === e.name){
                    foundPosition = i
                }
            });

            if (foundPosition !== -1){
                obj.toppings.splice(foundPosition, 1)
            } else {
                obj.toppings.push({name: e.name, price: e.price, img: e.img})
            }
        }
       
        setSales(obj);

    }
    return (
        <>
        <h2 className="title">CHOOSE ALL THE TOPPINGS YOU WANT</h2>
            <div className="container">
                {product.map((e, i) => {
                    
                    return (

                        <div onClick={()=>setTotalPrice(e, i)} className="cards" style={selected[i] == true ? {backgroundColor: "blue"}: {}} >
                            <img src={e.img} alt={e.name} />

                            <h2>{e.name}</h2>
                            <p>{e.price}€</p>
                        </div>

                    )
                })}</div>
            <div className="Bt">
                <Link to="/meat"> <input className="move" type="submit" name="boton" value="Back"/> </Link>
                <h3>TOTAL: {total}€</h3>
                <Link to="/drinks"> <input className="move" type="submit" name="button" value="Next"/> </Link>
            </div>
        </>
    );
}

export default Toppings;