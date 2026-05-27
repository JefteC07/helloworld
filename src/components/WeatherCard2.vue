<template>
  <div class="card">
    <h2>Clima en {{ ciudadInfo ? ciudadInfo.nombre : '...' }}</h2>
    <p v-if="cargando">Cargando...</p>
    <p v-else-if="error">{{ error }}</p>
    <div v-else-if="clima">
      <p><b>Temperatura: </b>{{ clima.temperatura }}°C</p>
      <p><b>Viento: </b>{{ clima.viento }} km/h</p>
    </div>
  </div>

  <div class="box">
    <input
      v-model="busqueda"
      @keyup.enter="obtenerCiudad"
      placeholder="Escriba una ciudad. Ej: Cancun"
    />
    <button @click="obtenerCiudad" :disabled="cargandoc">
      {{ cargandoc ? 'Buscando...' : 'Buscar ciudad' }}
    </button>
    <hr />
    <div class="info" v-if="ciudadInfo">
      <h2>{{ ciudadInfo.nombre }}</h2>
      <p><b>Ubicación: </b>{{ ciudadInfo.pais }}</p>
      <p><small>Tipo de lugar: {{ ciudadInfo.tipo }}</small></p>
    </div>
    <p class="error" v-if="errorc">{{ errorc }}</p>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #0d9bad33;
  border-radius: 12px;
  padding: 24px;
  max-width: 320px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
h2 {
  color: rgb(9, 87, 110);
}
.error {
  color: red;
}
button {
  background: #15d6ac;
  color: black;
  border: none;
  padding: 8px 16px;
  cursor: pointer;
}
</style>

<script setup>
import { ref } from 'vue'
import axios from 'axios'

const busqueda = ref('')
const ciudadInfo = ref(null)
const cargandoc = ref(false)
const errorc = ref(null)
const cargando = ref(false)
const error = ref('')
const clima = ref(null)
const latitud = ref(null)
const longitud = ref(null)

const obtenerCiudad = async () => {
  if (!busqueda.value) return

  cargandoc.value = true
  errorc.value = null
  ciudadInfo.value = null
  clima.value = null
  latitud.value = null
  longitud.value = null

  try {
    const { data } = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: {
        name: busqueda.value,
        count: 1,
        language: 'es',
        format: 'json'
      }
    })

    if (data.results && data.results.length > 0) {
      const lugar = data.results[0]
      latitud.value = lugar.latitude
      longitud.value = lugar.longitude
      ciudadInfo.value = {
        nombre: lugar.name,
        pais: lugar.country,
        tipo: lugar.feature_code
      }
      await obtenerClima()
    } else {
      errorc.value = 'No se encontró resultados para la ciudad'
    }
  } catch (e) {
    errorc.value = 'Error de conexión'
  } finally {
    cargandoc.value = false
  }
}

async function obtenerClima() {
  if (!ciudadInfo.value) return

  cargando.value = true
  error.value = ''

  try {
    const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: latitud.value,
        longitude: longitud.value,
        current: 'temperature_2m,wind_speed_10m',
        timezone: 'auto'
      }
    })
    clima.value = {
      temperatura: res.data.current.temperature_2m,
      viento: res.data.current.wind_speed_10m
    }
  } catch (e) {
    error.value = 'No se pudo obtener el clima'
  } finally {
    cargando.value = false
  }
}
</script>