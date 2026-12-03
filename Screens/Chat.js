
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { TouchableOpacity } from "react-native";
import firebase from "../Config";
import { ref } from "firebase/database";

const database = firebase.database();
const ref_ListeDiscussions = database.ref("ListeDiscussions");

export default function Chat(props) {
  const { currentid, secondid } = props.route.params;

  const idDiscussion =
    currentid > secondid
      ? currentid + secondid
      : secondid + currentid;

  const ref_une_discussion =
    ref_ListeDiscussions.child(idDiscussion);

  const ref_LesMessages =
    ref_une_discussion.child("LesMessages");

  const [message, setMessage] = React.useState("");
  const [data, setData] = React.useState([]);

  // Lecture des messages depuis Firebase
  useEffect(() => {
    ref_LesMessages.on("value", (snapshot) => {
      var d = [];

      snapshot.forEach((un_message) => {
        d.push(un_message.val());
      });

      setData(d);
    });

    return () => {
      ref_LesMessages.off();
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("../assets/profile.png")}
            style={styles.avatar}
          />

          <View style={styles.contactInfo}>
            <Text style={styles.nom}>
              Nom du contact
            </Text>

            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />

              <Text style={styles.status}>
                En ligne
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons
              name="call-outline"
              size={22}
              color="#16A34A"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.headerButton}>
            <Ionicons
              name="ellipsis-vertical"
              size={22}
              color="#2563EB"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Liste des messages */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
        renderItem={({ item }) => {
          const lemien = item.sender == currentid;

          return (
            <View
              style={[
                styles.messageRow,
                lemien
                  ? styles.rowSent
                  : styles.rowReceived,
              ]}
            >
              {/* Photo devant le message reçu */}
              {!lemien && (
                <Image
                  source={require("../assets/profile.png")}
                  style={styles.messageAvatar}
                />
              )}

              {/* Bulle du message */}
              <View
                style={[
                  styles.message,
                  lemien
                    ? styles.messageSent
                    : styles.messageReceived,
                ]}
              >
                <Text style={styles.messageText}>
                  {item.valeur}
                </Text>

                <Text
                  style={[
                    styles.messageTime,
                    lemien && styles.messageTimeSent,
                  ]}
                >
                  {item.time}
                </Text>
              </View>
            </View>
          );
        }}
      />

      {/* Zone de saisie */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <Ionicons
            name="happy-outline"
            size={24}
            color="#16A34A"
          />

          <TextInput
            placeholder="Écrire un message..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={message}
            onChangeText={(txt) => setMessage(txt)}
          />

          <Ionicons
            name="attach-outline"
            size={23}
            color="#2563EB"
          />
        </View>

        <TouchableOpacity
          onPress={() => {
            const key = ref_LesMessages.push().key;
            const ref_un_message =
              ref_LesMessages.child(key);

            ref_un_message.set({
              id: key,
              type: "text",
              valeur: message,
              time: new Date().toLocaleTimeString(),
              sender: currentid,
              reciver: secondid,
            });
          }}
          style={styles.sendButton}
        >
          <Ionicons
            name="send"
            size={21}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  // Header
  header: {
    marginTop: 45,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    elevation: 3,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    borderWidth: 2,
    borderColor: "#DCFCE7",
  },

  contactInfo: {
    justifyContent: "center",
  },

  nom: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#16A34A",
    marginRight: 6,
  },

  status: {
    fontSize: 12,
    color: "#64748B",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  headerButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F8FAFC",
    alignItems: "center",
    justifyContent: "center",
  },

  // Messages
  messagesContent: {
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 25,
  },

  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 14,
  },

  rowSent: {
    justifyContent: "flex-end",
  },

  rowReceived: {
    justifyContent: "flex-start",
  },

  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },

  message: {
    maxWidth: "78%",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 18,
  },

  messageSent: {
    backgroundColor: "#16A34A",
    borderBottomRightRadius: 5,
  },

  messageReceived: {
    backgroundColor: "#2563EB",
    borderBottomLeftRadius: 5,
  },

  messageText: {
    fontSize: 15,
    lineHeight: 21,
    color: "#FFFFFF",
  },

  messageTime: {
    fontSize: 10,
    color: "#DBEAFE",
    textAlign: "right",
    marginTop: 6,
  },

  messageTimeSent: {
    color: "#DCFCE7",
  },

  // Zone de saisie
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    gap: 10,
  },

  inputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 28,
    paddingHorizontal: 15,
    height: 52,
    gap: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#1E293B",
  },

  sendButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
});
