<template>
  
  <div class="search-box">
    <input 
      v-model="ciudadInput" 
      type="text" 
      placeholder="Escribe una ciudad"
      @keyup.enter="enviarBusqueda"
    />
    <button @click="enviarBusqueda">Buscar</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const ciudadInput = ref('')

const emit = defineEmits(['buscar'])

function enviarBusqueda() {
  if (ciudadInput.value.trim() !== '') {
    emit('buscar', ciudadInput.value)
  }
}
</script>

<style scoped>
.search-box { display: flex; margin-bottom: 20px;}
input {padding: 8px 12px; border: 1px solid #ffff; border-radius: 8px;}
button {background: #6b97f7; color: white; border: none; padding: 8px 16px; border-radius: 8px; cursor: pointer;
}
</style>