
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { TouchableOpacity } from 'react-native'
import { TouchableHighlight } from 'react-native'
import { useNavigation } from '@react-navigation/native'


const data = [
  {nom:"test", Psuedo: 'test', numero: '123456789' },
  {nom:"test2", Psuedo: 'test2', numero: '987654321' },
  {nom:"test3", Psuedo: 'test3', numero: '456789123' },
];

export default function ListCompte(props) {
      const navigation = useNavigation()
  return (
    <View style={styles.container}>

      <TextInput
        placeholder='Rechercher un compte'
        style={styles.search}
      />

      <FlatList
        data={data}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => {
          return (
           <TouchableOpacity style={styles.account} activeOpacity={0.7}>

  <Image
    source={require('../../assets/profile.png')}
    style={styles.profile}
  />

  <TouchableOpacity style={styles.info} activeOpacity={0.7}>
    <Text style={styles.name}>{item.nom}</Text>
    <Text style={styles.pseudo}>{item.Psuedo}</Text>
    <Text style={styles.number}>{item.numero}</Text>
  </TouchableOpacity>

  <View style={styles.icons}>

    <TouchableOpacity style={styles.iconCall} activeOpacity={0.6}>
      <Ionicons name="call" size={20} color="#16A34A" />
    </TouchableOpacity>

    <TouchableOpacity style={styles.iconSms} activeOpacity={0.6}>
      <Ionicons name="mail" size={20} color="#2563EB" />
    </TouchableOpacity>

   <TouchableOpacity
  style={styles.iconChat}
  activeOpacity={0.6}
  onPress={() => navigation.navigate('Chat')}
>
  <Ionicons name="chatbubble" size={20} color="#9333EA" />
</TouchableOpacity>

  </View>

</TouchableOpacity>
          )
        }}
      />

      <Text style={styles.footer}>ListCompte</Text>

    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 15,
  },

  search: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    fontSize: 15,
  },

  account: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
  },

  profile: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  pseudo: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 3,
  },

  number: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 3,
  },

  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  iconCall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconSms: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconChat: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3E8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 10,
  },

})
