import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ImageBackground, Image } from 'react-native';

export default function App() {
  return (
    <ImageBackground
    source={{uri:'https://i.pinimg.com/1200x/12/c3/ee/12c3ee73c9715b65de0a06272b5ddf05.jpg'}}
style = {styles.background}
>

    <View style={styles.topContainer}>
      <Text style = {styles.text}>Welcome to the Fade Valorant app</Text>
      <Image
       source={{ uri:'https://i.pinimg.com/736x/47/d4/b6/47d4b6d6861bffe0f1b5e4ad0871a6c5.jpg'}}
       style={styles.smallImage}   
     />   

      <StatusBar style="auto" />
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60
  },
background: {
  flex: 1,
  resizeMode: 'cover'
},

text: {
  fontSize:22,
  fontWeight: 'bold',
  color: 'mediumgrey',
  marginBottom: 20,
  paddingHorizontal: 10,
},
smallImage:{
   width: 120,
   height: 120,
   borderRadius: 10,
},




});
