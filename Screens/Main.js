
import { View, Text } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'

import ListCompte from './Main/ListCompte'
import GroupDisc from './Main/GroupDisc'
import ParametreCompte from './Main/ParametreCompte'

const Tab = createBottomTabNavigator()

export default function Main(props) {
  const USERID = props.route.params?.USERID;
  return (

    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarShowLabel: true,

        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',

        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        tabBarIcon: ({ focused, color, size }) => {
          let iconName

          if (route.name === 'ListCompte') {
            iconName = focused ? 'people' : 'people-outline'
          } else if (route.name === 'GroupDisc') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline'
          } else if (route.name === 'ParametreCompte') {
            iconName = focused ? 'settings' : 'settings-outline'
          }

          return (
            <Ionicons
              name={iconName}
              size={23}
              color={color}
            />
          )
        },
      })}
    >

      <Tab.Screen
        name="ListCompte"
        component={ListCompte}
        initialParams={{ USERID: USERID }}
        options={{ title: 'Contacts' }}
      />

      <Tab.Screen
        name="GroupDisc"
        component={GroupDisc}
        
        options={{ title: 'Discussions' }}
      />

      <Tab.Screen
        name="ParametreCompte"
        component={ParametreCompte}
        initialParams={{ USERID: USERID }}
        options={{ title: 'Paramètres' }}
      />

    </Tab.Navigator>

  )
}
