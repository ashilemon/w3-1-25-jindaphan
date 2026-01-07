import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function cal() {

    const router = useRouter()
    const [side, setSide] = useState(0)
    const [area, setArea] = useState(0)

    function CalSquare() {
        var result = side * side
        setArea(result)
    }

  return (
    <SafeAreaView>
      <Text style={{fontSize:20,textAlign:'center',backgroundColor:'rosybrown'}}>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
      <Text style={{fontSize:20,textAlign:'center',backgroundColor:'rosybrown'}}>ด้าน : {side} , พื้นที่ : {area} </Text>
      <TextInput
        style={{borderWidth: 1,backgroundColor:'beige'}}
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))}
      />
      <Button color={'darkgreen'} title='คำนวณ' onPress={() => CalSquare()}/>
      <Button color={'green'} title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
    </SafeAreaView>
  )
}