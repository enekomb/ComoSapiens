import { useState } from "react";

function Sales({total, sales}){
    let [input, setInput] = useState("")
        
    if(sales.bread !== undefined){
    
    }
    if(sales.meat !== undefined){
      
    }
    if(sales.toppings !== undefined){
      sales.toppings.forEach(element => {
        
      });
    }
    if(sales.drinks !== undefined){
      sales.drinks.forEach(element => {
        
      });
    }
    
return(<>
<h2 className="title">ORDER SUMMARY</h2>
<input onChange={(e)=>setInput(e.target.value)} value={input} className="salesT" type="text" name="salesT" placeholder="Order name"/>
{sales.bread !== undefined ? 
                 <div className="check">
                    <img src={sales.bread.img} alt={sales.bread.name}/>
                    <p>Bread: {sales.bread.name} {sales.bread.price}€</p>
                </div>: <></>}

{sales.meat !== undefined ? 
                <div className="check">
                    <img src={sales.meat.img} alt={sales.meat.name}/>
                    <p>Meat: {sales.meat.name} {sales.meat.price}€</p>
                </div>: <></>}

{sales.toppings !== undefined ? 
  sales.toppings.map((element, index) => {
      return(<div key={`topping-${index}`} className="check">
                <img src={element.img} alt={element.name}/>
                <p>Topping: {element.name} {element.price}€</p>
             </div>)
  })
: <></>}

{sales.drinks !== undefined ? 
    sales.drinks.map((element, index) => {
        return(<div key={`drink-${index}`} className="check">
                <img src={element.img} alt={element.name}/>
                <p>Drink: {element.name} {element.price}€</p>
            </div>)
    })
: <></>}

<button onClick={addDB}>Checkout: {total}€</button>
</>)

function addDB() {
    if (input === "") {
        alert("Name is required");
    } else {
        let objToBody = {
            name: input,
            bread: sales.bread,
            meat: sales.meat,
            toppings: sales.toppings,
            drinks: sales.drinks,
        };
        console.log(objToBody);

        let body = JSON.stringify(objToBody);

        fetch(`http://localhost:9000/sales`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: body,
        })
            .then(function (response) {
                return response.json();
            })
            .then(function (response) {
                if (
                    response.message === "Order registered successfully"
                ) {
                    alert("YOUR ORDER IS ON THE WAY!");
                    window.location.href = "http://localhost:3000";
                    
                } else {
                    alert("There was an error, please try again");
                }
            });
    }
}
}





export default Sales;