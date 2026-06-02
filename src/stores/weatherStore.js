import {defineStore} from 'pinia'
import {ref,computed} from "vue"
import {interpretaCodigo} from '../services/weatherService'

export const useWeatherStore = defineStore('weather',()=>{
    //Estados 
    const ciudad = ref('Cancun')
    const latitud= ref(20.97)
    const longitud = ref(-86.93)
    /*const temperatura = ref(null)
    const viento = ref(null)*/
    const cargando = ref(false)
    const error = ref('')

    //Datos del clima agrupados con reactive
    const clima = reactive({
    temperatura: null,
    viento: null,
    codigoClima: 0,
    ultimaActualizacion: null
    })

    //Historial de ciudades consultadas
    const historial = ref({})


    //variable computadas
    const tieneClima = computed(()=>clima.temperatura !==null)

    const descripcionClima = computed(()=>{
        if(!tieneClima.value) return 'Sin datos'
        if(clima.temperatura > 35) return 'Muy caluroso :C'
        if(clima.temperatura > 25) return 'Calido'
        if(clima.temperatura > 15) return 'Templado'
        return 'Fresco'
    })

    //Funcion computada: Regresa el icono segun el codigo de clima openmeteo
    const iconoClima = computed(()=>{
        tieneClima.value ? interpretaCodigo(clima.codigoClima).emoji : '🌐'
    })

    //Funcion computada: Tiempo desde la ultima actualizacion
    const tiempoActualizacion = computed(()=>{
        if(!clima.ultimaActualizacion) return 'Nunca'
        
        const minutos = Math.floor((Date.now()-clima.ultimaActualizacion)/60000)
        if(minutos < 1) return 'Menos de un minuto'
        if(minutos < 60) return `Hace ${minutos} min.`
        return `Hace ${Math.floor(minutos/60)} h.`
    })

    //acciones
    function setCiudad(nombre,lat,lon){
        ciudad.value = nombre
        latitud.value = lat
        longitud.value = lon
    }

    function setClima(temp, vientKm, cod){
        clima.temperatura=temp
        clima.viento=vientKm
        clima.codigoClima=cod
    }

    function limpiarError(){
        error.value=''
    }

    //Exponer todo lo que los componentes pueden utilizar

    return{
        ciudad, latitud, longitud, 
        clima, historial, cargando, error, 
        tieneClima, descripcionClima, iconoClima, tiempoActualizacion,
        setCiudad, setClima, limpiarError
    }

})