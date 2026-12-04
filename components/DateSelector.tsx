import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Colors from '../constants/Color'

type DateItem = {
    month  : string 
    day : number
    weekday : string
    key: string
}

const generateDates = () : DateItem[] => {
    const base = new Date(2026, 3, 23)
    return Array.from({length: 5}, (_, i) => {
        const date = new Date(base )
        date.setDate(base.getDate() + i)
        return{
            month : date.toLocaleDateString('en-Us',{month : 'short'}),
            day : date.getDate(),
            weekday : date.toLocaleDateString('en-US',{weekday : 'short'}),
            key : date.toISOString()
        }
    })
}

const DATES = generateDates();
const DEFAUT_SELECTED =  DATES[2].key

const DateSelector = () => {
    const [selectedDate, setSelectedDate] = useState(DEFAUT_SELECTED)
  return (
    <ScrollView
    horizontal
    showsVerticalScrollIndicator ={false}
    contentContainerStyle={styles.container}>
    
    {
        DATES.map((item) => {
            const isSelected = item.key === selectedDate

            return (
                <TouchableOpacity
                key={item.key}
                style={[styles.dateItem, isSelected && styles.dateItemSelected]}>
                    <Text style={[styles.month, isSelected && styles.dateItemSelected]}>
                        {item.month}
                    </Text>
                    <Text style={[styles.day, isSelected && styles.dateItemSelected]}>
                        {item.day}
                    </Text>
                    <Text style={[styles.weekday, isSelected && styles.dateItemSelected]}>
                        {item.weekday}
                    </Text>
                </TouchableOpacity>
            )
        })
    }

    </ScrollView>
  )
}

export default DateSelector

const styles = StyleSheet.create({
     container: {
    paddingHorizontal: 16,
    gap: 8,
    paddingVertical: 10,
  },
  dateItem: {
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    minWidth: 64,
  },
  dateItemSelected: {
    backgroundColor: Colors.primary,
  },
  month: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  day: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  weekday: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  selectedText: {
    color: "#FFFFFF",
  },
})