import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, Button, Linking } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';


export default function App() {
	const contactMe = () => {
	  Linking.openURL("mailto:iambexnewton@gmail.com");
	};

  return (
    <ScrollView >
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
        <Text>Software Engineer</Text>
        <AntDesign name="heart" size={24} color="black" />
        <View style={{ flexDirection: 'row', marginVertical: 15, gap: 50 }}>
          <AntDesign name="github" size={24} color="black" />
          <AntDesign name="mail" size={24} color="black" />
          <AntDesign name="medium" size={24} color="black" />
        </View>

        <Button title="Contact me" onPress={contactMe} />
        <Text style={{ padding: 10, fontSize: 16, lineHeight: 20 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Nam
          aliquam sem et tortor consequat id porta nibh. Pellentesque nec
          nam aliquam sem. Placerat duis ultricies lacus sed. Non curabitur
          gravida arcu ac tortor dignissim convallis aenean. Amet nisl purus
          in mollis nunc. Vel elit scelerisque mauris pellentesque pulvinar
          pellentesque. Sagittis orci a scelerisque purus semper eget duis
          at tellus. Sed libero enim sed faucibus turpis in eu mi bibendum.
          Duis at consectetur lorem donec massa sapien faucibus et molestie.
          At ultrices mi tempus imperdiet nulla malesuada pellentesque elit
          eget. Purus sit amet volutpat consequat mauris nunc congue nisi
          vitae. Urna condimentum mattis pellentesque id nibh tortor id.
          Consequat id porta nibh venenatis. Lectus vestibulum mattis
          ullamcorper velit sed ullamcorper. Mauris a diam maecenas sed enim
          ut sem. Volutpat commodo sed egestas egestas fringilla phasellus.
          Turpis egestas integer eget aliquet nibh praesent tristique magna
          sit. Congue mauris rhoncus aenean vel elit scelerisque. Tellus
          integer feugiat scelerisque varius morbi enim. Consectetur a erat
          nam at. Bibendum arcu vitae elementum curabitur vitae nunc. Sit
          amet consectetur adipiscing elit. Rhoncus mattis rhoncus urna
          neque viverra justo. Malesuada pellentesque elit eget gravida.
          Vitae nunc sed velit dignissim sodales ut eu sem integer.
        </Text>

     <StatusBar style="auto" />
      </View>
    </ScrollView>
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
