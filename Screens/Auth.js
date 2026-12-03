import { StatusBar } from 'expo-status-bar';
import { BackHandler, Button, ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native';
import firebase from '../Config';

const auth = firebase.auth(); 
  

export default function Auth(props)

 {
  let email = "mohamedrommene16@gmail.com", password ="20052003"







  return (
    <ImageBackground   
    source={require('../assets/téléchargement.jpg')}
    style={styles.container}>
      <View
        style={{ backgroundColor: '#95c9f4', borderwidth: 1,
           borderRadius: 10,
           width: "95%",justifyContent: 'center',
           alignItems: 'center',   

          }}
      >
      <Text
      style={{  
      fontSize: 32,
      fontWeight: 'bold',
      color: '#fff',
      fontStyle: 'italic',
      backgroundColor: '#84a5af',
      width: "98%",
      textAlign: 'center',
      }}
  >
      BienVenue!
      </Text>

      <TextInput onChangeText={(txt) => (email = txt)} style={styles.inputStyle} inputMode="email" placeholder="email@site.com" ></TextInput> 


      <TextInput onChangeText={(txt) => (password = txt)} style={styles.inputStyle} secureTextEntry={true} placeholder="password***"></TextInput> 


      <Button  onPress={() => {auth.signInWithEmailAndPassword(email, password)
        .then(() => {
          const USERID = auth.currentUser.uid;
          props.navigation.navigate('Main', { USERID: USERID });})
        .catch((error) => {alert(error.message);});}} title="connect" ></Button>


      <Button  onPress={() => {BackHandler.exitApp();}} title="Exit!" color="#172524" ></Button>



      <Text onPress={() => {props.navigation.navigate('Register')}}>create an account</Text>
     </View>

      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  inputStyle: {
    width: "100%",
    textAlign: 'center',
    backgroundColor: 'rgba(53, 13, 13, 0.27)',
    borderWidth   : 1,
    margin: 5,
    borderRadius: 8,
    fontSize: 16,
    fontWeight: 'bold',

  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  }
});


