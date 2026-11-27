
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  View,
  Image,
  ScrollView
} from 'react-native'

import React from 'react'
import { useSafeAreaFrame } from 'react-native-safe-area-context'
import { useState } from 'react'
import firebase from '../../Config'


const database = firebase.database();
const ref_ListeComptes=database.ref('LesComptes');


export default function ParametreCompte(props) {
    const [Nom, setNom] = useState('Anonyme')
    const [Pseudo, setPseudo ]= useState('Anonyme')
    const [Numero, setNumero] = useState('not set')




  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>Paramètres du compte</Text>
      <Text style={styles.subtitle}>
        Gérez vos informations personnelles
      </Text>

      <View style={styles.profileContainer}>
        <Image
          style={styles.profileImage}
          source={require('../../assets/profile.png')}
        />

        <Text style={styles.profileName}>Mon profil</Text>

        <Text style={styles.profileDescription}>
          Informations personnelles
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nom</Text>
        <TextInput
        value={Nom}
        onChangeText={setNom}
        style={styles.input}
        placeholder="Votre nom"
        placeholderTextColor="#999"
        />

        <Text style={styles.label}>Pseudo</Text>
        <TextInput
        value={Pseudo}
        onChangeText={setPseudo}
        style={styles.input}
        placeholder="Votre pseudo"
        placeholderTextColor="#999"
        />

        <Text style={styles.label}>Numéro de téléphone</Text>
        <TextInput
        value={Numero}
        onChangeText={setNumero}
        style={styles.input}
        placeholder="Votre numéro"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
        />
        <TouchableHighlight 
        onPress={() => {
            const key = ref_ListeComptes.push().key;
            const refCompte = ref_ListeComptes.child(key);
            refCompte.set({
              Nom: Nom,
              Pseudo: Pseudo,
              Numero: Numero
            });
        }}
          style={styles.saveButton}
          underlayColor="#1d4ed8"
        >
          <Text style={styles.saveText}>Enregistrer</Text>
        </TouchableHighlight>

        <TouchableHighlight
        style={styles.logoutButton}
        underlayColor="#f1f5f9"
        onPress={() => props.navigation.replace('Auth')}
        >
        <Text style={styles.logoutText}>Déconnecter</Text>
        </TouchableHighlight>

        <TouchableHighlight
          style={styles.deleteButton}
          underlayColor="#fee2e2"
        >
          <Text style={styles.deleteText}>
            Supprimer mon compte
          </Text>
        </TouchableHighlight>

      </View>

    </ScrollView>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 35,
    paddingBottom: 50,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },

  profileContainer: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 25,
    borderRadius: 20,
    marginBottom: 25,
    elevation: 2,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#DBEAFE',
  },

  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 12,
  },

  profileDescription: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 5,
  },

  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    elevation: 2,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },

  input: {
    height: 50,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: '#0F172A',
    marginBottom: 18,
  },

  saveButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
  },

  saveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  logoutButton: {
    backgroundColor: '#F1F5F9',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  logoutText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '600',
  },

  deleteButton: {
    backgroundColor: '#FEF2F2',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },

  deleteText: {
    color: '#DC2626',
    fontSize: 15,
    fontWeight: '600',
  },

})
