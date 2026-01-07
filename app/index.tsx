import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { blue } from 'react-native-reanimated/lib/typescript/Colors'

export default function App() {

    const router = useRouter()

  return (
    <SafeAreaView style={{gap:5,marginTop:20,alignItems:'center'}}>
        <Button color={'red'} title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส' onPress={() => router.navigate("/cal")}/>
        <Button color={'pink'} title='หน้าแปลงออนซ์เป็นกรัม' onPress={() => router.navigate("/oz")}/>
    </SafeAreaView>
    
  )

}