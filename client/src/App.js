import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import NotFound from "./error/NotFound";
import Order from "./main/Order";
import Bread from "./main/Bread";
import Meat from "./main/Meat";
import Toppings from "./main/Toppings";
import Drinks from "./main/Drinks";
import "./App.css"
import Sales from "./main/Sales";
import background from "./cheese.jpg"

function App() {
  let [products, setProducts] = useState(undefined);
  let [total, setTotal] = useState(0)
  let [sales, setSales] = useState({bread:undefined,meat:undefined,toppings:undefined,drinks:undefined})
  let [selected, setSelected] = useState([])
  let [aSelected, setASelected] = useState([])

  useEffect(()=>{
    debugger;
    let totalPrice = 0;
    if(sales.bread !== undefined){
      totalPrice += sales.bread.price;
    }
    if(sales.meat !== undefined){
      totalPrice += sales.meat.price;
    }
    if(sales.toppings !== undefined){
      sales.toppings.forEach(element => {
        totalPrice += element.price;
      });
    }
    if(sales.drinks !== undefined){
      sales.drinks.forEach(element => {
        totalPrice += element.price;
      });
    }
    setTotal(totalPrice)
  }, [sales])

  useEffect(()=>{
    if(products!=undefined){
      console.log(products)
      let toppings = products.filter((product) => {
        return product.type === "toppings"
      })
      let drinks = products.filter((product) => {
        return product.type === "drinks"
      })
      let arrayT = []
      for (let i = 0; i < toppings.length; i++) {
          arrayT.push(false)
      }
      setSelected(arrayT)
  
      let arrayD = []
      for (let i = 0; i < drinks.length; i++) {
          arrayD.push(false)
      }
      setASelected(arrayD)
    }
  }, [products])

  useEffect(() => {
    fetch(`http://localhost:9000/order`)
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  if (products !== undefined) {
    let meat = products.filter((product) => {
      return product.type === "meat"
    })
    let bread = products.filter((product) => {
      return product.type === "bread"
    })
    let toppings = products.filter((product) => {
      return product.type === "toppings"
    })
    let drinks = products.filter((product) => {
      return product.type === "drinks"
    })
    

    return (
      <BrowserRouter>
      <div style={{background: `url(${background}) 100% repeat`, minHeight: "120vh"}}>
        <Routes>
          <Route path="/" element={<Order />} />
          <Route path="/bread" element={<Bread product={bread} total={total} setTotal={setTotal} sales={sales} setSales={setSales}/>} />
          <Route path="/meat" element={<Meat product={meat} total={total} setTotal={setTotal} sales={sales} setSales={setSales}/>} />
          <Route path="/toppings" element={<Toppings product={toppings} total={total} setTotal={setTotal} sales={sales} setSales={setSales}  selected={selected} setSelected={setSelected}/>} />
          <Route path="/drinks" element={<Drinks product={drinks} total={total} setTotal={setTotal} sales={sales} setSales={setSales} aSelected={aSelected} setASelected={setASelected}/>} />
          <Route path="/sales" element={<Sales total={total} sales={sales}/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </BrowserRouter>)
  } else {
    return <NotFound />
  }
}

export default App;
