
import { StyleSheet, Text, TextInput, View, FlatList, } from 'react-native'
import React from 'react'
import { useState } from 'react';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';
import  Header  from '../component/Header';
import Category from '../component/Category'
import ProductCard from '../component/ProductCard'
import Fontisto from "react-native-vector-icons/Fontisto";
// import { FlatList } from 'react-native-reanimated/lib/typescript/Animated';
import data from "../data/data.json"
const categories = ['Trending Now', "All", 'New', 'Mens','Womens']




const HomeScreen = () =>{

  const [products, setProducts] = useState(data.products)
  const [selectedCategory,setSelectedCategory] = useState("Mens");
  // const [isLiked, setIsLiked] = useState(false);

  const handleLiked = (item)=>{
    const newProducts = products.map((prod)=>{
      if(prod.id===item.id){
        return{
        ...prod,
        isLiked: true,
        };
       
    }
       return prod;
  })

  setProducts(newProducts)
}
    return(

        <LinearGradient colors={['#FFFBFC', '#FDF0F3']}
         style={styles.container}>
          
          <Header/>

       
    <FlatList 
    data={products}
     renderItem={({ item }) => <ProductCard item={item}
      handleLiked={handleLiked}
      />}

     ListHeaderComponent={
      <>

       <Text style={styles.matchText}>Match Your Style</Text>

      
          <View style={styles.inputContainer}>

             <View style={styles.iconContainer}>

                 <Fontisto  name={"search"} size ={ 20} color ={"#XC0C0C0"}/>

             </View>

            <TextInput style={styles.textInput} placeholder='Search'/>
          </View>

         <FlatList 
  data={categories}
  renderItem={({ item }) => <Category 
    item ={item}
   selectedCategory = {selectedCategory} 
   setSelectedCategory = {setSelectedCategory}
   />}

  keyExtractor={(item) => item}
  horizontal={true}
  showsHorizontalScrollIndicator ={false}

    />
      
      </>
     }

     
     numColumns={2}
     showsVerticalScrollIndicator ={false}
     contentContainerStyle={{
      paddingBottom:150,
     }}

     />
{/* 
     <View style={{
     flexDirection:"row",
      }}>

     <ProductCard/>
     <ProductCard/>
    </View> */}
  
  </LinearGradient>

    );
};

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    
    // justifyContent: "center",
    // textAlign:"center",
    // color:"red"
    paddingTop: 50, // pushes content down
  paddingHorizontal: 16,

  padding:20,
    
  },

  matchText:{
    fontSize:28,
    color:"#000000",
    marginTop:25,
  },

  inputContainer:{
    backgroundColor:"white",
    height:48,
    borderRadius:12,
    justifyContent:"center",
    alignItems:"center",
    flexDirection:"row",
    marginVertical:20,


  },

  iconContainer:{
    marginHorizontal:15,

  },

  textInput:{
    flex:1,
   
    borderColor:"black"
  }
  
})

