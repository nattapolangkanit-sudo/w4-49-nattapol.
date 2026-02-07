import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Home() {
    const [text, setText] = useState("")
    const [fruit, setFruit] = useState("")

    useEffect(() => {
        loadFruit()
    }, [])

    async function saveFruit(){
        await AsyncStorage.setItem("fruit", text)
        setFruit(text)
        setText("")
    }

    async function loadFruit(){
        const data = await AsyncStorage.getItem("fruit")
        if (data !== null) {
            setFruit(data)
        }
    }

    async function removeFruit() {
        await AsyncStorage.removeItem("fruit")
        setFruit("")
    }

    return(
        <View style={myStyles.container}>
            <Text style={{color:"#822" , fontSize:20 ,}}>Fruit🍎 : {fruit}</Text>

            <TextInput
                style={myStyles.input}
                value={text}
                onChangeText={setText}
                placeholder="กรอกชื่อผลไม้"
            />

            <TouchableOpacity onPress={saveFruit}>
                <Text style={{marginTop:20 , color:"#2baf2b", borderRadius: 5, padding: 10 , backgroundColor:"pink" , fontSize:22 , width:80 , textAlign: "center"}}>บันทึก</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={removeFruit}>
                <Text style={{marginTop:20 , color:"#FA2A55", borderRadius: 5, padding: 10 , backgroundColor:"pink" , fontSize:22 , width:100 , textAlign: "center"}}>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container: {
        backgroundColor:"#FFDEAD",
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"80%",
        padding:10
    }
})