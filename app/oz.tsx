import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function oz() {
        const router = useRouter()
        const [oz, setoz] = useState(0)
        const [gram, setgram] = useState(0)
    
        function CalSquare() {
            var result = oz * 28.3495
            setgram(result)
        }
    
      return (
        <SafeAreaView>
          <Text style={{fontSize:20,textAlign:'center',backgroundColor:'plum'}}>คำนวณพื้นที่ออนซ์เป็นกรัม</Text>
          <Text style={{fontSize:20,textAlign:'center',backgroundColor:'plum' }}> ออนซ์: {oz}  กรัม: {gram}  </Text>
          <TextInput
             style={{borderWidth: 1,backgroundColor:'pink'}}
             placeholder='กรอกขนาดของออนซ์'
             value={oz.toString()}
             onChangeText={(e) => setoz(Number(e))}
             />
            <Button color={'darkgreen'} title='คำนวณ' onPress={() => CalSquare()}/>
            <Button color={'green'} title='กลับหน้าหลัก' onPress={() => router.navigate("/")}/>
        </SafeAreaView>
      )
}