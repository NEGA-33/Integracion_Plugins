import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Button } from 'react-native'
import * as Device from 'expo-device'

// Pantalla que usa expo-device para obtener información del dispositivo
// En SCAM este plugin se usará para capturar el Device ID del celular
// y evitar que un empleado marque asistencia desde el celular de otro
export default function MiDispositivo() {

  // Guarda el identificador único del dispositivo
  const [deviceId, setDeviceId] = useState<string | null>(null)

  // useEffect se ejecuta una sola vez cuando la pantalla carga
  useEffect(() => {
    // getDeviceTypeAsync detecta si es teléfono, tablet o escritorio
    obtenerInfo()
  }, [])

  function obtenerInfo() {
    // Device.modelName devuelve el nombre del modelo del dispositivo
    // Ejemplo: "Samsung Galaxy A15", "Redmi Note 12"
    const id = Device.modelName + '_' + Device.osInternalBuildId
    setDeviceId(id)
  }

  // Muestra el Device ID en una alerta al presionar el botón
  // En SCAM este ID se envía al servidor para verificar que el dispositivo
  // esté registrado y autorizado para ese empleado
  function mostrarDeviceId() {
    alert('Device ID:\n' + deviceId)
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Mi Dispositivo</Text>
      <Text style={styles.subtitulo}>Plugin: expo-device</Text>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Marca</Text>
        <Text style={styles.valor}>{Device.brand ?? 'No disponible'}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Modelo</Text>
        <Text style={styles.valor}>{Device.modelName ?? 'No disponible'}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Sistema operativo</Text>
        <Text style={styles.valor}>{Device.osName ?? 'No disponible'}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Versión OS</Text>
        <Text style={styles.valor}>{Device.osVersion ?? 'No disponible'}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Build interno</Text>
        <Text style={styles.valor}>{Device.osInternalBuildId ?? 'No disponible'}</Text>
      </View>

      <View style={styles.dato}>
        <Text style={styles.etiqueta}>Es dispositivo físico</Text>
        <Text style={styles.valor}>{Device.isDevice ? 'Sí' : 'No (emulador)'}</Text>
      </View>

      <View style={styles.boton}>
        <Button title="Ver Device ID completo" onPress={mostrarDeviceId} />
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
    maxWidth: '50%',
    textAlign: 'right',
  },
  boton: {
    marginTop: 30,
  },
})