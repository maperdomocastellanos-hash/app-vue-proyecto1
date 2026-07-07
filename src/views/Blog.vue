<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
    
    <h1 class="text-3xl font-extrabold text-gray-900 text-center mb-8 tracking-tight">
      Mis Publicaciones
    </h1>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      
      <div 
        v-for="publi in publicaciones" 
        :key="publi.id" 
        class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col"
      >
        <div class="aspect-square w-full bg-gray-200 overflow-hidden relative">
          <img 
            :src="publi.cover_image" 
            :alt="publi.title"
            class="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div class="p-4 flex flex-col flex-grow justify-between">
          <div>
            <h2 class="text-lg font-semibold text-gray-800 line-clamp-2 hover:text-indigo-600 transition-colors">
              {{ publi.title }}
            </h2>
          </div>
          
          <div class="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between">
            <span class="text-xl font-bold text-gray-900">
              ${{ publi.precio }}
            </span>
            
            <button class="text-sm bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-medium py-1.5 px-3 rounded-lg transition-colors">
              Ver detalle
            </button>
          </div>
        </div>

      </div> </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const publicaciones = ref([]);

onMounted(() => {
    obtenerDatosApiBackend();
});

function obtenerDatosApiBackend() {
    //Codigo obtenido en: https://jsonplaceholder.typicode.com/
    fetch('https://dev.to/api/articles')
        .then(response => response.json())
        .then(json => publicaciones.value = json)
        .catch(error => console.error('Error al obtener datos:', error));
}
</script>