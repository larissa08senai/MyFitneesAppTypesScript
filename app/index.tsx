import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Image, StyleSheet, Text, View } from "react-native";



export default function Splash(){

    const scale = useRef(new Animated.Value(1)).current;

    useEffect(( ) => { 
        Animated.timing(scale,{
            toValue: 1.5,
            duration: 6000,
            useNativeDriver: true,
        }).start(() => {
            router.replace("/(tabs)");
        });
        },[]);

        
  

    return (
        <View style={styles.caixa}>
            <Image
            source={require("../assets/images/Logo.jpg")}
            style={styles.imagem}
            resizeMode="cover"
            />

            <Animated.View style = {[styles.caixe , {transform: [{scale}]}]}>
                <Text style={styles.texto}>My App Fitness</Text>
            </Animated.View>

        </View>
        
    );
}

const styles = StyleSheet.create({
    caixa:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    caixe: {
        position: "absolute",
        bottom: 50,
        left: 0,
        right: 0,
        alignItems: "center",
    },
    imagem: {
        width: 200,
        height: 200,
        borderRadius: 100,
    },
    texto: {
        fontSize: 24,
        color: "#6f2da8"
    }
});