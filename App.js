import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image
        source={require('./assets/window.png')}
        style={{
          width: '100%',
          height: 200,
        }} />
      <Image
        source={require('./assets/me.png')}
        style={{
          width: 200,
          height: 200,
          borderRadius: 150,
          borderColor: 'white',
          borderWidth: 5,
          marginTop: -25,
        }} />

      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Rebecca Newton</Text>
      <Text>Front end software engineer</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
