
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';

import React, { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import firebase from '../../Config';

const database = firebase.database();
const ref_ListeComptes = database.ref('LesComptes');

export default function ListCompte(props) {
  const USERID = props.route.params?.USERID;

  const navigation = useNavigation();

  const [data, setData] = useState([]);
  const [recherche, setRecherche] = useState('');

  // Lecture de la liste des comptes Firebase
  useEffect(() => {
    const listener = (snapshot) => {
      const d = [];

      snapshot.forEach((un_compte) => {
        const compte = un_compte.val();

        d.push({
          USERID: un_compte.key,
          ...compte,
        });
      });

      setData(d);
    };

    ref_ListeComptes.on('value', listener);

    return () => {
      ref_ListeComptes.off('value', listener);
    };
  }, []);

  // Filtrer les comptes
  const comptesFiltres = data.filter((item) => {
    // Ne pas afficher le compte connecté
    if (item.USERID === USERID) {
      return false;
    }

    const nom = item.nom || '';
    const pseudo = item.Pseudo || item.Psuedo || '';
    const numero = item.numero || '';

    const texteRecherche = recherche.toLowerCase();

    return (
      nom.toLowerCase().includes(texteRecherche) ||
      pseudo.toLowerCase().includes(texteRecherche) ||
      numero.toLowerCase().includes(texteRecherche)
    );
  });

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Rechercher un compte"
        placeholderTextColor="#999"
        style={styles.search}
        value={recherche}
        onChangeText={(txt) => setRecherche(txt)}
      />

      <FlatList
        data={comptesFiltres}
        keyExtractor={(item) => item.USERID}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Aucun compte trouvé
          </Text>
        }
        renderItem={({ item }) => {
          const pseudo = item.Pseudo || item.Psuedo || '';

          return (
            <View style={styles.account}>
              <Image
                source={require('../../assets/profile.png')}
                style={styles.profile}
              />

              <View style={styles.info}>
                <Text style={styles.name}>
                  {item.nom || 'Sans nom'}
                </Text>

                <Text style={styles.pseudo}>
                  {pseudo}
                </Text>

                <Text style={styles.number}>
                  {item.numero || ''}
                </Text>
              </View>

              <View style={styles.icons}>
                <TouchableOpacity
                  style={styles.iconCall}
                  activeOpacity={0.6}
                >
                  <Ionicons
                    name="call"
                    size={20}
                    color="#16A34A"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconSms}
                  activeOpacity={0.6}
                >
                  <Ionicons
                    name="mail"
                    size={20}
                    color="#2563EB"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconChat}
                  activeOpacity={0.6}
                  onPress={() => {
                    navigation.navigate('Chat', {
                      currentid: USERID,
                      secondid: item.USERID,
                    });
                  }}
                >
                  <Ionicons
                    name="chatbubble"
                    size={20}
                    color="#9333EA"
                  />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <Text style={styles.footer}>
        ListCompte
      </Text>
    </View>
  );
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

  empty: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 30,
    fontSize: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 10,
  },
});
