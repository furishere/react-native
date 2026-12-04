import { useState } from "react";
import { Alert, Button, Text, View, Switch, ScrollView, TextInput, Pressable, Image, FlatList,} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const data = [{
  id :"1",
  title : "green"
},{
  id :"2",
  title : "blue"
},{
  id : "3",
  title : "purple"
}]

export default function HomeScreen(){
  const[value, setValue] = useState("")
  const [isEnabled, setIsEnabled] = useState(false)
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState)

  const pressMe = () => {
    Alert.alert("Button Clicked")
  }
  return <SafeAreaView>
  {/* <ScrollView> */}
  {/* <View> */}
    <TextInput
    keyboardType="default"
    value={value}
    onChangeText={setValue}
    style={{
      borderWidth : 1
    }}
    multiline
    numberOfLines={4}
    placeholder="Enter your text"
    />
    <Pressable onPress={pressMe}>
      <Text>Make me pressable</Text>
    </Pressable>
    <Image
    source={{
      uri : "https://pbs.twimg.com/profile_images/2122830324938014721/llPXxFew_400x400.jpg"
    }}
    style ={{
      height:150,
      width : 150
    }}
    />
    {/* {[...Array(30)].map((_, i)=> (
      <Text style={{
      fontSize : 24
    }}>
      Hello from Home Screen {i + 1}
    </Text>
    ))} */}
    
    <Button title="Click Me" onPress={pressMe}/>
    <Switch
    value={isEnabled}
    onValueChange={toggleSwitch}/>

    <FlatList 
    data={data}
    keyExtractor={(item) => item.id}
    renderItem={({item}) => <Text>
      {item.title}
    </Text>}
    />
    {/* </View> */}
    {/* </ScrollView> */}
    </SafeAreaView>
}

// onPressIn, onPressOut, onLongPress
//  resizeMode