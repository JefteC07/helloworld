<script setup>
import { watch, onMounted, onUnmounted } from 'vue' 
import { useWeatherStore } from '../stores/weatherStore'
import { obtenerClima } from '../services/weatherService'

const store = useWeatherStore();
let timer = null;

async function cargarClima() {
    store.cargando = true;
    store.limpiarError()
    try {
        const datos = await obtenerClima(store.latitud, store.longitud)
        store.setClima(datos.temperatura, datos.viento, datos.codigoClima)
    } catch {
        store.error = "No se puede obtener el clima. Verifica tu conexión."
    } finally {
        store.cargando = false
    }
}

/*Watch: recarrgar cuando el usuario cambia de ciudad
Solo se ejecutará cuand latitud o longitud cambian */
watch(
    [()=> store.latitud, ()=> store.longitud],
    ()=>cargarClima()
)

onMounted(async()=>{
    await cargarClima()
    timer = setInterval(cargarClima, 5*60*1000) // cada 5 minutos
})

onUnmounted(()=>{
    clearInterval(timer) //Limpiar el timer
})

</script>

<template>
    <div class="card">
        <header>
            <h2>
                {{ store.ciudad }}
            </h2>
            <span class="badge">
            {{ store.descripcionClima }}
            {{ store.codigoClima != null ? interpretaCodigo(store.codigoClima).emoji : '' }}
            </span>
        </header>
        <div v-if="store.cargando" class="estado">
            Obteniendo clima...
        </div>
        <div v-else-if="store.error" class="estado error">
            {{ store.error }}
        </div>
        <div v-else class="datos">
            <p class="temp">
                {{ store.temperatura }}
            </p>
            <p class="viento">
                {{ store.viento }}
            </p>
            <button @click="cargarClima" :disabled="store.cargando">
                {{ store.cargando ? "Actualizando.." : "Actualizar.." }}
            </button>
        </div>
    </div>
</template>

<style scoped>
.card    { border:2px solid #2563EB; border-radius:16px;
           padding:28px; max-width:340px; font-family:Arial; }
header   { display:flex; justify-content:space-between; align-items:center; }
h2       { color:#1E3A5F; margin:0; }
.badge   { background:#DBEAFE; color:#1E3A5F; padding:4px 10px;
           border-radius:20px; font-size:13px; }
.temp    { font-size:48px; font-weight:800; color:#2563EB; margin:16px 0 0; }
.viento  { color:#374151; margin:4px 0; }
.estado  { padding:20px 0; color:#374151; }
.error   { color:#991B1B; }
button   { margin-top:16px; background:#2563EB; color:white;
           border:none; padding:10px 20px; border-radius:8px; cursor:pointer; }
button:disabled { opacity:0.5; cursor:not-allowed; }
</style>