import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
//  import { NavigationContainer } from "@react-navigation/native"; 
import { View, Text } from "react-native";
import HomeScreen from "../../src/screen/HomeScreen"
import CartScreen from "../../src/screen/CartScreen"
import ProductDetailsScreen from "../../src/screen/ProductDetailsScreen"
import Entypo from "react-native-vector-icons/Entypo"
import MaterialIcons from "react-native-vector-icons/MaterialIcons"
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons"
import FontAwesome6 from "react-native-vector-icons/FontAwesome6"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import { CartProvider, CartContext , } from "../../src/context/CartContext";
import React, { useContext } from "react";


  const Tab = createBottomTabNavigator();
  const Stack = createNativeStackNavigator();


  function Home(){
    return(
      <View>
            <Text> Home </Text>
      </View>
    )
  }

  const MyHomeStack = ()=>{
    return(
         <Stack.Navigator 
         screenOptions = {{
          headerShown:false,
         }}
        //  initialRouteName=""
         >
             <Stack.Screen name="HOME" component={HomeScreen} />
              <Stack.Screen name="PRODUCT_DETAILS" component={ProductDetailsScreen} />
         </Stack.Navigator>

    );
  }
  const App = () =>{
  return(
  
    <CartProvider>
   
      <Tab.Navigator
      screenOptions={{
        headerShown: false,
        // tabBarShowLabel: false,
       tabBarInactiveTintColor: "",

       
        
      }} 

      // initialRouteName=""
      >
          <Tab.Screen 
          name = "HOME" 
          component={MyHomeStack}
          options={{
            tabBarIcon:({size , color }) => {
              return <Entypo name = {"home"}
               size = { 25 }
              color = {"white"}
             
              />
            }
          }}
          />
          <Tab.Screen name = "REORDER" 
          component={Home}
           options={{
            tabBarIcon:( {size , color}) => (
              
              <MaterialIcons name = {"reorder"}
              size = { 25}
              color = { "white"}

                  />
                  
            )
          }}
          
          />

          <Tab.Screen 
          name = "CART"
          component={CartScreen}
          options={{

            tabBarIcon :({size,color}) =>{
              const { carts } = useContext (CartContext);

              return(
                <View>
                 <MaterialCommunityIcons
              name = {"cart"}
              size = {25}
              color={"white"}
              />
              <View style ={{
                position:"absolute",
                height:14,
                width:14,
                borderRadius:10,
                backgroundColor: "red",
                justifyContent:"center",
                alignItems:"center",
                top:-10,
                right:-5,
              }}>
                <Text style={{
                  fontSize:10,
                  color:"black",
                  fontWeight:"500"
                }} 
                >{carts?.length}</Text>
              </View>
              </View>
              )
            }
          
            
          }}
          />
            
               



          <Tab.Screen name = "ACCOUNT"
           component={Home}
             options={{
            tabBarIcon:({ size , color}) => {
              return <FontAwesome6 name = {"user"}
              size = { 25 }
              color = {"white"}
              
              />
            }
          }}
          
          />

          


      </Tab.Navigator>
          </CartProvider>
     

        
     

    
  );
};

export default App
