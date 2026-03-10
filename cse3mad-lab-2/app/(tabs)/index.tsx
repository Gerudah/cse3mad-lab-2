import { Button, View, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style = {Styles.containerColumn}>
      <View style = {Styles.containerRow}>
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
    alignItems: 'center',
    padding: 40,

  },
  containerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 40,
  },
});
