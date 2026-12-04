
import { View, Text, StyleSheet, ImageBackground, Pressable } from 'react-native'
import React from 'react'
import {Link}  from "expo-router"

import coffeeShop from "@/assets/images/download.jpg"

const App = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={coffeeShop}
        resizeMode="cover"
        style={styles.image}
      >
        <Text style={styles.title}>Coffee Shop</Text>
        <Link style={styles.link} href="/explore" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonTitle}>
            Explore
          </Text>
        </Pressable>
        </Link>
      </ImageBackground>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "blue",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 120
  },
  link: {
    color: "blue",
    fontSize: 42,
    fontWeight: "bold",
    textAlign: "center",
    textDecorationLine : 'underline',
    padding : 4
  },
  button: {
    height : 60,
    borderRadius : 20,
    justifyContent : "center",
    backgroundColor : 'rgba(0,0,0,0.75)',
    padding : 6
  },
  buttonTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    padding : 4
  },
})