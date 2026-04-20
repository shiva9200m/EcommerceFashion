import { createContext } from "react";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [carts, setCarts] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = async () => {
    let cartsData = await AsyncStorage.getItem("carts"); // ✅ same key
    cartsData = cartsData ? JSON.parse(cartsData) : [];

    setCarts(cartsData);
    totalSum(cartsData); // ✅ pass data
  };

  const addToCart = async (item) => {
    const itemExits = carts.findIndex((cart) => cart.id === item.id);

    if (itemExits === -1) {
      const newCartItems = [...carts, item];

      await AsyncStorage.setItem("carts", JSON.stringify(newCartItems)); // ✅ fixed key
      setCarts(newCartItems);
      totalSum(newCartItems); // ✅ correct
    }
  };

  const deleteItemfromCart = async (item) => {
    const newItems = carts.filter((cart) => cart.id !== item.id);

    await AsyncStorage.setItem("carts", JSON.stringify(newItems)); // ✅ fixed
    setCarts(newItems);
    totalSum(newItems); // ✅ correct
  };

  const totalSum = (data) => {
    const sum = data.reduce((amount, item) => amount + item.price, 0);
    console.log("totalSum:", sum);
    setTotalPrice(sum);
  };

  const value = {
    carts,
    addToCart,
    totalPrice,
    deleteItemfromCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};







// import { createContext } from "react";
// import { useState , useEffect} from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage"
// export const CartContext = createContext()

//  export const CartProvider = ({children}) =>{
//     const [carts, setCarts] = useState([]);
//     const [totalPrice, setTotalPrice] = useState(0);
//     useEffect(()=>{
//         loadCartItems();
//     },[]);

//     const loadCartItems = async ()=> {
//       let  carts = await AsyncStorage.getItem("carts");
//         carts = carts? JSON.parse(carts) :[];
       
//          setCarts(carts);
//          totalSum(carts);
//     }

    


//     const addToCart = async (item) => {
//     const itemExits = carts.findIndex((cart) => cart.id === item.id);

//     if (itemExits === -1) {
//         const newCartItems = [...carts, item];
//         await AsyncStorage.setItem("cart", JSON.stringify(newCartItems));
//         setCarts(newCartItems);
//         setTotalPrice(totalSum);

//     }
// };


// const deleteItemfromCart = async (item) => {
//     const newItems = carts.filter((cart)=> cart.id!== item.id);
   
//      await AsyncStorage.setItem("carts", JSON.stringify);
//      setCarts(newItems);
//      totalSum(newItems)
// }

    


//     const totalSum =()=>{
//         const totalSum = carts.reduce ((amount, item) => amount + item.price, 0);
//         console.log('totalSum:', totalSum);
//         setTotalPrice(totalSum)
        
//     }

//     const value = {
//         carts,
//         addToCart,
//         totalPrice,
//         deleteItemfromCart,
//     };

    

//     return <CartContext.Provider value = {value}>{children}</CartContext.Provider>
// }