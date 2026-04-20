
import { StyleSheet, Text, TouchableOpacity, View , FlatList} from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import Header from "../../src/component/Header";
import CartCard from "../../src/component/CartCard";
// import { CartContext } from "../../src/context/cartContext";
import { useContext } from 'react';
import {CartContext}  from '../../src/context/CartContext';


const CartScreen = () => {
  const { carts , totalPrice, deleteItemfromCart } = useContext(CartContext)
  return (
    <LinearGradient  colors={['#FFFBFC', '#FDF0F3']}
     style = {styles.container}>

       <View  style={styles.headerContainer}>
               <Header isCart = {true}/>
       </View>
        
        
      
      
{/* 
      <FlatList data ={[carts]}
      ListHeaderComponent={
      <>
   
      </>}
      renderItem={() => <CartCard />} */}

      <FlatList 
      data={carts}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => <CartCard item={item} deleteItemfromCart = {deleteItemfromCart} />}
      ListHeaderComponent={<></>}

     
     

      ListFooterComponent={
        <>
                <View style = {styles.priceContainer}>
        <View style ={styles.price}>
          <Text style = {styles.Text}>Total:</Text>  
          <Text style = {styles.Text}>{totalPrice}</Text> 
         </View> 
        <View style ={styles.price}>
         <Text style = {styles.Text}>Shipping:</Text> 
         <Text style = {styles.Text}>$00.0:</Text> 
         </View>
      </View>

      <View style= {styles.divider}/>
     <View style ={styles.price}>
      <Text>GrandTotal:</Text>
      <Text  style ={[styles.price,{ color : "black", fontWeight:"700"}]}>${totalPrice}</Text>
      </View>
        </>
      }
      showsVerticalScrollIndicator = {false}
      />

 

      <TouchableOpacity style = {styles.btnckot}>
        <Text style= {styles.btntxt}>CheckOut</Text>
      </TouchableOpacity>
    </LinearGradient>
  )
}
export default CartScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:25,
    },

    headerContainer:{
        marginTop:20,
        marginBottom:20,
    },

    price:{
      flexDirection:"row",
      justifyContent:"space-between",
      marginHorizontal:20,
      marginVertical:10,
    },

    priceContainer:{
      marginTop:40,
    },

    Text:{
      color:"#757575",
      fontSize:18
    },

    divider:{
      borderWidth:1,
      borderColor:"#C0C0C0",
      marginVertical:10,
    },

    btnckot:{
      backgroundColor:"#E96E6E",
      width:"100%",
      margin:10,
      justifyContent:"center",
      borderRadius:10,
      
      
      
    },

    btntxt:{
      fontSize:25,
      color:"white",
      textAlign:"center",
      padding:8,


    }

    
})