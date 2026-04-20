
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react'
// import { useState } from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from 'expo-router';

const ProductCard = ({ item, handleLiked}) => {

    const navigatiation = useNavigation();

    
  return (
    <TouchableOpacity onPress={() =>{
        navigatiation.navigate("PRODUCT_DETAILS", {item})
    }} style={styles.container}>
        <Image source={{uri: item.image}}
        style = {styles.coverImage}
        />

        <Text style = {styles.title}>{item.title}</Text>
        <Text style = {styles.price}>${item.price}</Text>
      
    <TouchableOpacity onPress={()=> {
        handleLiked(item);
    }}
     style = {styles.heartContainer}>

        {
           item?. isLiked?(
                 <FontAwesome
                        name ={"heart"} 
                        size ={23} 
                        color = {"#E55B5B"}
                        
                 />
                    ):

            (
                <FontAwesome
                    name ={"heart-o"} 
                    size ={23} 
                    color = {"#E55B5B"}
                    
                 />
                     )
          }

       
    </TouchableOpacity>

    </TouchableOpacity>

    

  
  )
}

export default ProductCard

const styles = StyleSheet.create({
    container:{
        flex:1,
        marginTop:10,
        position:"relative"


    },
    coverImage:{
        height:256,
        width:156,
        borderRadius:20,
        marginVertical:10,
        marginHorizontal:10,
        marginRight:10,
    },
    title:{
        fontSize:18,
        color:"#444444",
        fontWeight:"600",
        paddingLeft:15,

    },

    price:{
         fontSize:18,
        color:"#9C9C9C",
        fontWeight:"600",
         paddingLeft:15,
    },

    heartContainer:{
        height:34,
        width:34,
        backgroundColor:"#FFFFFF",
        justifyContent:"center",
        alignItems:"center",
        borderRadius:17,
        position:"absolute",
        top:20,
        right:20,


    }
})