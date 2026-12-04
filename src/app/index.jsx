import { View, Text } from 'react-native'
import React, { useState } from 'react'
import {data} from "@/data/todo.js"

const index = () => {
    const [ todos, setTodos] = useState()
  return (
    <View>
      <Text>index</Text>
    </View>
  )
}

export default index