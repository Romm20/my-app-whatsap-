import { StatusBar } from 'expo-status-bar';
import { Button, ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native';
import firebase from '../Config';



const auth = firebase.auth();







export default function Register (props)
 {

   var email, password ,confirmPassword;

  return (
    <ImageBackground   
    source={require('../assets/téléchargement.jpg')}
    style={styles.container}>
      <View
        style={{ backgroundColor: '#365d7c20', borderwidth: 1,
           borderRadius: 10,
           width: "95%",justifyContent: 'center',
           alignItems: 'center',  
           height: "300", 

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
      Register
      </Text>


      <TextInput onChangeText={(txt) => (email = txt)}style={styles.inputStyle} placeholder="email@site.com" inputMode="email" ></TextInput> 


      <TextInput onChangeText={(txt) => (password = txt)} style={styles.inputStyle} placeholder="password***" secureTextEntry={true}></TextInput> 


      <TextInput onChangeText={(txt) => (confirmPassword = txt)} style={styles.inputStyle} placeholder="***confirm password***" secureTextEntry={true}></TextInput> 


      <Button onPress={() => {if (password == confirmPassword) {auth.createUserWithEmailAndPassword(email, password)
      .then(()=>{
        const USERID = auth.currentUser.uid;
        props.navigation.navigate('ParametreCompte', { USERID: USERID });})
      .catch((error)=>{alert(error.message)})} 
      else 
      {alert("passwords don't match")}}} title="Register" ></Button>


      <Button onPress={() => props.navigation.goBack()} title="Back" color="#172524" ></Button>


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


