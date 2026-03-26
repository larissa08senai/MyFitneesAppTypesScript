import { StyleSheet, Text, View } from 'react-native';
import AppBar from '../AppBar';


export default function Home(){
  return(
    <View style={styles.container}>

      <AppBar title="My App FItness" />
      <View style = {styles.content}>
        <Text style={styles.text} >
          Meu Fitness App 
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems:"center",
    backgroundColor: "#B131FA",
    color: "#4A0074"
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems:"center",
  },
  text: {
    fontSize: 24,
    color: "#5944a6",
    fontWeight: "bold",
  },

});