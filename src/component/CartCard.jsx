
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import FontAwesome6 from "react-native-vector-icons/FontAwesome6" 
const imageUrl =  "https://res.cloudinary.com/dlc5c1ycl/image/upload/v1710567613/cwlk21f74nd9iamrlzkh.png"

const CartCard = ({item, deleteItemfromCart}) => {
  return (
    <View style ={styles.container}>
        <Image source = {{uri:item.image}} style ={styles.CVimg}/>

        <View style = {styles.CardContant}>
                <Text style = {styles.title}>{item.title} </Text>  
                <Text style = {styles.price}>{item.price}</Text> 
       <View style ={styles.circleSize}>
             <View style ={[styles.circle , { backgroundColor:"#7094C1"}]}/>
             <View style = {styles.textSz}>
                <Text style ={styles.circleText}>{item.size}</Text>
             </View>
      </View>  
       </View>
      <Text></Text>
      {/* <TouchableOpacity onPress  ={()=>{
        deleteItemfromCart(item);
      }}> */}

      <TouchableOpacity
  onPress={() => {
    if (deleteItemfromCart) {
      deleteItemfromCart(item);
    } else {
      console.log("Function not received");
    }
  }}
>
      <FontAwesome6 name ={"trash"} color = {"#F68CB5"} size = {23}/>
      </TouchableOpacity>
    </View>
  )
}

export default CartCard

const styles = StyleSheet.create({
  
   container:{
    
       flexDirection:"row"
   },

   CVimg:{
             height:120,
             width:"25%",
             borderRadius:5,
             
   },
   CardContant:
   {
    flex:1,
    marginHorizontal:20,
   },
  title:{
    fontSize:18,
    color:"#444444",
    fontWeight:500,

  } ,
  price:{
    color:"#797979",
    marginVertical:10,
    fontSize:18,
  },
  circle:{
    height:30,
    width:30,
    borderRadius:20,
   
  },
  circleSize:{
    flexDirection:"row",
    
  },

  textSz:{
    height:30,
    width:30,
    backgroundColor:"white",
    borderRadius:16,
    justifyContent:"center",
    alignItems:"center",
    marginLeft:15
  },

  circleText:{
    fontSize:18,
    fontWeight:500,
  }
  
  
})