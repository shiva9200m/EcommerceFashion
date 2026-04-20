
import { StyleSheet,  View, Image, Text , TouchableOpacity} from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from 'expo-router'

const Header = ({isCart}) => {

  const navigation = useNavigation();

  return (
    <View style = {styles.container}>
      <TouchableOpacity  onPress ={()=> navigation.navigate("HOME"

  )} style={styles.appIconContainer}>
        {
          isCart?(
            <Ionicons name={"chevron-back"}
            color ={"#E96E6E"} size = {24} />
          ):(
            <Image  source ={require("../assets/appicon.png")} 
        style={styles.appIcon}/>
          )
          
        }
        
      </TouchableOpacity>
      {isCart &&
      <Text style ={styles.txtstyle}>My Cart</Text>}
      <Image source = {require("../assets/dp.png")}
      style = {styles.dp}/>
    </View>
  )
}


export default Header

const styles = StyleSheet.create({
  appIconContainer:{
    backgroundColor:"#FFFFFF",
    height:44,
    width:44,
    borderRadius:22,
    justifyContent:"center",
    alignItems:"center"
  },
  appIcon:{
    height:28,
    width:28,
  },

  dp:{
     height:44,
    width:28,
    borderRadius:30,
  },

  container:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"

  }, 
  txtstyle:{
    color:"black",
    fontSize:24,
  },
  
})