import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Button } from 'react-native'
import * as Location from 'expo-location'

// Pantalla que usa expo-location para obtener las coordenadas GPS del dispositivo
// En SCAM este plugin se usará para capturar la ubicación del empleado al marcar asistencia
export default function MiUbicacion() {

  // Guarda el objeto de ubicación que devuelve expo-location
  const [location, setLocation] = useState<Location.LocationObject | null>(null)

  // Guarda el mensaje de error si el usuario niega el permiso de ubicación
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // useEffect se ejecuta una sola vez cuando la pantalla carga
  // Pide el permiso GPS y obtiene la posición actual automáticamente
  useEffect(() => {
    (async () => {

      // requestForegroundPermissionsAsync pide permiso para acceder al GPS
      // solo mientras la app está abierta (no en segundo plano)
      let { status } = await Location.requestForegroundPermissionsAsync()

      if (status !== 'granted') {
        setErrorMsg('Permiso de ubicación denegado')
        return
      }

      // getCurrentPositionAsync obtiene la posición actual del dispositivo
      let location = await Location.getCurrentPositionAsync({})
      setLocation(location)

    })()
  }, [])

  // Muestra las coordenadas en una alerta al presionar el botón
  // En SCAM estas coordenadas se envían al servidor para verificar el perímetro
  function mostrarCoordenadas() {
    if (location) {
      alert(
        'Latitud: ' + location.coords.latitude + '\n' +
        'Longitud: ' + location.coords.longitude + '\n' +
        'Altitud: ' + (location.coords.altitude ?? 'No disponible') + ' m\n' +
        'Precisión: ± ' + location.coords.accuracy + ' m'
      )
    }
  }

  // Mientras no hay ubicación ni error, muestra un mensaje de carga
  if (!location && !errorMsg) {
    return (
      <View style={styles.container}>
        <Text style={styles.texto}>Obteniendo ubicación...</Text>
      </View>
    )
  }

  // Si hubo error de permiso lo muestra en pantalla
  if (errorMsg) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{errorMsg}</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Mi Ubicación GPS</Text>
      <Text style={styles.subtitulo}>Plugin: expo-location</Text>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Latitud</Text>
        <Text style={styles.valor}>{location!.coords.latitude.toFixed(8)}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Longitud</Text>
        <Text style={styles.valor}>{location!.coords.longitude.toFixed(8)}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Altitud</Text>
        <Text style={styles.valor}>
          {location!.coords.altitude ? location!.coords.altitude.toFixed(2) + ' m' : 'No disponible'}
        </Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Precisión</Text>
        <Text style={styles.valor}>
          {location!.coords.accuracy ? '± ' + location!.coords.accuracy.toFixed(0) + ' m' : 'No disponible'}
        </Text>
      </View>

      <View style={styles.boton}>
        <Button title="Ver coordenadas completas" onPress={mostrarCoordenadas} />
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#F0FAFA',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0D9488',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  dato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  etiqueta: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  valor: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '600',
  },
  boton: {
    marginTop: 30,
  },
  texto: {
    textAlign: 'center',
    fontSize: 16,
    color: '#64748B',
  },
  error: {
    textAlign: 'center',
    fontSize: 16,
    color: 'red',
  },
})