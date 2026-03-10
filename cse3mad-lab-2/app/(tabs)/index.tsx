import { Button, View, StyleSheet, TextInput, Text } from 'react-native';
import React from 'react';

export default function HomeScreen() {
  const [text, onChangeText] = React.useState("https://www.reactnative.dev/movies.json");
  const [webData, setWebData] = React.useState("");
  
  function _handleButtonPressAsync(){
    const request = new XMLHttpRequest();
    request.onreadystatechange = e => {
      if (request.readyState !== 4) {
        return;
      }
      if (request.status === 200) {
        console.log("Success: ", + request.responseText);
        setWebData('Status:' + request.status + " " + request.statusText + " " + request.responseText);
      } else {
        console.log("Error: " + request.responseText);
        setWebData("Error: " + request.status + " " + request.statusText + " " + request.responseText);
      }
      };
      request.open("GET", text);
      request.send();
}
  return (
    <View style = {Styles.containerColumn}>
      <View style = {Styles.containerRow}>
        <TextInput style = {Styles.textInput}
          onChangeText={onChangeText}
          value={text}
        />
        <Button
        title = "Request"
        onPress={()=> _handleButtonPressAsync()}/>
      </View>
      <Text style = {Styles.Text}>{webData}</Text>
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
  },

  Text: {
    justifyContent: 'space-between',
  }
});
