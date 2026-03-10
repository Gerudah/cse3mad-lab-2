import { Button, View, StyleSheet, TextInput } from 'react-native';
import React from 'react';

export default function HomeScreen() {
  const [text, onChangeText] = React.useState("Enter Url");
  return (
    <View style = {Styles.containerColumn}>
      <View style = {Styles.containerRow}>
        <TextInput style = {Styles.textInput}
          onChangeText={onChangeText}
          value={text}
        />
        <Button
        title = "click Me!"
        onPress={()=> alert("Stop pressing my buttons!")}/>
      </View>
    </View>
  );
}

const Styles = StyleSheet.create({
  containerColumn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: 40,

  },
  containerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 80,
  },

  textInput: {
    justifyContent: 'space-between',
  }
});
