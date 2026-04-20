
import { StyleSheet,  View  , Image, Text, TouchableOpacity} from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import Header from "../component/Header"
import  {useState, useContext} from "react";
import { useRoute , useNavigation} from '@react-navigation/native';
import { CartContext } from "../../src/context/CartContext";



const imageUrl =
    "https://res.cloudinary.com/dlc5c1ycl/image/upload/v1710567613/vulb5bckiruhpzt2v8ec.png";

    const sizes = ['S', "M","L","Xl"];
    const colorArray = [
        "#91A1B0",
        "#B11D1D",
        "#1F44A3",
        "#9F632A",
        "#1D752B",
        "#000000",
    ];

const ProductDetailsScreen = () => {
    const navigation = useNavigation()
    const {addToCart} = useContext(CartContext);
    const route = useRoute();
    const item = route.params.item;
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor,setSelectedColor] = useState(null)
    const handleAddToCart = (item) =>{ 
        item.size = selectedSize;
        item.color = selectedColor;
        addToCart(item)};
   
  return (
    <LinearGradient colors={['#FFFBFC', '#FDF0F3']}
             style={styles.container}>

                <View style = {styles.headerContainer}>
                    <Header/>
                </View>
                <Image source = {{uri:item.image}} 
                      style = {styles.coverImage}/>

                <View style= {styles.contactContainer}>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.price}>{item.price}</Text>
                </View>
                    <Text style={styles.SizeText}>Size</Text>
                <View style={styles.sizeContainer}>
                        
                        {  sizes.map((size,index)=>{
                                return(
                                    <TouchableOpacity key={index}
                                     style = {styles.sizeValueContainer} onPress={()=>{
                                        setSelectedSize(size);
                                     }}>

                                        <Text style = {[styles.sizeValue,
                                            selectedSize == size && 
                                        {
                                            color:'#E55B5B'
                                        } ]}
                                            >{size}</Text>

                                           

                                    </TouchableOpacity>
                                );
                            })}
                        
                </View>
                        <Text style={styles.ColorText}>Colors</Text>
                    
                    <View style = {styles.colorContainer}>
                        {
                            colorArray.map((color, index)=>{
                                return(
                                    <TouchableOpacity onPress ={()=>{
                                        setSelectedColor(color);
                                    }}
                                    key={index} 
                                    style={[styles.circleBorder,
                                        selectedColor=== color && {borderColor:color, borderWidth:2,},
                                    ]}>
                                        <View style={[styles.Circle, {
                                                backgroundColor:color
                                        }]}/>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
             <TouchableOpacity style ={styles.btn} 
             onPress = {()=>{
                handleAddToCart(item);
                 navigation.navigate("CART")

             }}>
                <Text style= {styles.btntxt}>Add to Cart</Text>
                </TouchableOpacity>   
    </LinearGradient>
  )
}

export default ProductDetailsScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
    },

    headerContainer:{
        padding:15,
    },
    coverImage:{
        width:"100%",
        height:420,
    },

    contactContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginHorizontal:20,
        marginVertical:15,

    },
    title:{
       fontSize: 20,
       color:'#444444',
       fontWeight:"500",
    },
    price:{
       fontSize: 20,
       color:'#4D4C4C',
       fontWeight:"500",
    },

    SizeText:{
         fontSize: 20,
       color:'#444444',
       fontWeight:"500",
       marginHorizontal:20,
    

    },

    sizeContainer:{
        flexDirection:"row",
        // marginHorizontal:20,
    },

    sizeValueContainer:{
          height:36,
          width: 36,
          borderRadius:18,
          backgroundColor:"#FFFFFF",
            justifyContent:"center",
            alignItems:"center",
            marginHorizontal: 15,
       

    },
    sizeValue:{
        fontSize:18,
        fontWeight:"600",
       

    },

    ColorText:{
            fontSize: 20,
       color:'#444444',
       fontWeight:"500",
       marginHorizontal:20,
       marginTop:10,
      
    },

    Circle:{
        height:30,
        width:30,
        borderRadius:18,
        
    },
    colorContainer:{
        flexDirection:"row",
        marginHorizontal:20,
        marginTop:3,
       alignItems:"center",
    },

    circleBorder:{
        
        height:40,
        width:40,
        borderRadius:24,
        justifyContent:"center",
        alignItems:"center",
        marginHorizontal:5,

    },

    btntxt:{
        
        height:30,
        fontSize:20,
        fontWeight:"600",
        color:'white',
        textAlign:"center"

    },

    btn:{
         backgroundColor:"#E96E6E",
         padding:10,
         margin:8,
         borderRadius:10,
         
    }

})