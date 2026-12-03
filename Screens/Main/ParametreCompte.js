import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  View,
  ScrollView,
  Alert,
} from 'react-native';

import firebase from '../../Config';

export default function ParametreCompte(props) {
  const USERID = props.route.params.USERID;

  const ref_ListeComptes = firebase.database().ref('LesComptes');
  const ref_moncompte = ref_ListeComptes.child(USERID);

  const [Nom, setNom] = useState('');
  const [Pseudo, setPseudo] = useState('');
  const [Numero, setNumero] = useState('');

  // Récupération des informations du compte
  useEffect(() => {
    const listener = (snapshot) => {
      const compte = snapshot.val();

      if (compte) {
        setNom(compte.Nom || compte.nom || '');
        setPseudo(compte.Pseudo || compte.Psuedo || '');
        setNumero(compte.Numero || compte.numero || '');
      } else {
        setNom('');
        setPseudo('');
        setNumero('');
      }
    };

    ref_moncompte.on('value', listener);

    return () => {
      ref_moncompte.off('value', listener);
    };
  }, [USERID]);

  // Enregistrement des modifications
  const enregistrer = () => {
    ref_moncompte
      .update({
        USERID: USERID,
        Nom: Nom,
        Pseudo: Pseudo,
        Numero: Numero,
      })
      .then(() => {
        Alert.alert('Succès', 'Informations enregistrées');
      })
      .catch((error) => {
        Alert.alert('Erreur', error.message);
      });
  };

  // Suppression du compte dans Firebase
  const supprimer = () => {
    Alert.alert(
      'Supprimer le compte',
      'Voulez-vous vraiment supprimer ce compte ?',
      [
        {
          text: 'Annuler',
          style: 'cancel',
        },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            ref_moncompte
              .remove()
              .then(() => {
                Alert.alert('Succès', 'Compte supprimé');
                props.navigation.replace('Auth');
              })
              .catch((error) => {
                Alert.alert('Erreur', error.message);
              });
          },
        },
      ]
    );
  };

  // Déconnexion
  const deconnexion = () => {
    props.navigation.replace('Auth');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titre}>Paramètres du compte</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Nom</Text>

        <TextInput
          style={styles.input}
          value={Nom}
          onChangeText={setNom}
          placeholder="Nom"
        />

        <Text style={styles.label}>Pseudo</Text>

        <TextInput
          style={styles.input}
          value={Pseudo}
          onChangeText={setPseudo}
          placeholder="Pseudo"
        />

        <Text style={styles.label}>Numéro</Text>

        <TextInput
          style={styles.input}
          value={Numero}
          onChangeText={setNumero}
          placeholder="Numéro"
          keyboardType="phone-pad"
        />

        {/* Bouton Enregistrer */}
        <TouchableHighlight
          style={styles.bouton}
          underlayColor="#15803D"
          onPress={enregistrer}
        >
          <Text style={styles.boutonTexte}>Enregistrer</Text>
        </TouchableHighlight>

        {/* Bouton Supprimer */}
        <TouchableHighlight
          style={styles.boutonSupprimer}
          underlayColor="#B91C1C"
          onPress={supprimer}
        >
          <Text style={styles.boutonTexte}>Supprimer</Text>
        </TouchableHighlight>

        {/* Bouton Déconnexion */}
        <TouchableHighlight
          style={styles.boutonDeconnexion}
          underlayColor="#1D4ED8"
          onPress={deconnexion}
        >
          <Text style={styles.boutonTexte}>Déconnexion</Text>
        </TouchableHighlight>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    padding: 20,
  },

  titre: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 25,
    color: '#222',
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },

  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    color: '#222',
  },

  bouton: {
    backgroundColor: '#16A34A',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  boutonSupprimer: {
    backgroundColor: '#DC2626',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  boutonDeconnexion: {
    backgroundColor: '#2563EB',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },

  boutonTexte: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});