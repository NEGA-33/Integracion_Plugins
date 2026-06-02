import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import MiUbicacion from '../pages/MiUbicacion'
import MiDispositivo from '../pages/MiDispositivo'

// NavBar crea la barra de navegación inferior con 2 pestañas
// Una pestaña para el GPS y otra para la información del dispositivo
const tab = createBottomTabNavigator()

export default function NavBar() {
  return (
    <NavigationContainer>
      <tab.Navigator id="NavBar">
        <tab.Screen name="Ubicacion" component={MiUbicacion} />
        <tab.Screen name="Dispositivo" component={MiDispositivo} />
      </tab.Navigator>
    </NavigationContainer>
  )
}