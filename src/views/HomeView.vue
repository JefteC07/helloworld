<script setup>
import SearchBar from '../components/SearchBar.vue'
import WeatherCard from '../components/WeatherCard.vue'
import { useWeatherStore } from '../stores/weatherStore'

const store = useWeatherStore()

async function onBuscar(ciudad){
  const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${ciudad}&format=json&limit=1`)
  const data = await res.json()
  const resultado = data[0]
  if(resultado){
    store.setCiudad(resultado.display_name, parseFloat(resultado.lat), parseFloat(resultado.lon))
  }
}
</script>

<template>
  <section class="home">
        <h1>WeatherApp</h1>
        <p class="subtitle">Aplicación del clima en tiempo real</p>
        <SearchBar @buscar="onBuscar"/>
        <WeatherCard/>
    </section>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}
</style>