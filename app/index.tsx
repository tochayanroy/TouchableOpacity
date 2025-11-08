import React from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'

const index = () => {
  return (
    <View style={{flex:1, gap:50}}>
      <TouchableOpacity style={{height:80, width:250, backgroundColor:'red', borderRadius:40, justifyContent:'center', alignItems:'center'}} activeOpacity={0.1} >
        <Image source={{uri:"https://imgd.aeplcdn.com/1280x720/n/cw/ec/201293/hunter-350-2025-right-side-view-5.jpeg?isig=0"}} style={{height:50, width:50}}></Image>
      </TouchableOpacity>
       <TouchableOpacity style={{height:80, width:250, backgroundColor:'red', borderRadius:40, justifyContent:'center', alignItems:'center'}} activeOpacity={0.1} >
        <Image source={{uri:"https://cdn-icons-png.flaticon.com/512/189/189249.png"}} style={{height:50, width:50}}></Image>
      </TouchableOpacity>
    </View>
  )
}

export default index

const styles = StyleSheet.create({})