<template>
  <div class="max-w-4xl mx-auto p-6 space-y-8">
    
    <div class="border-b pb-4">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">Gestión de Productos</h1>
      <p class="text-sm text-gray-500 mt-1">Agrega, edita o elimina los productos de tu inventario.</p>
    </div>

    <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h2 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span>📦 Datos del Producto</span>
      </h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label for="nombre" class="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Nombre del producto</label>
          <input type="text" id="nombre" v-model="producto.Nombre" placeholder="Ej. Camiseta Algodón"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm">
        </div>

        <div>
          <label for="imagen" class="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">URL de la Imagen</label>
          <input type="text" id="imagen" v-model="producto.Imagen" placeholder="https://ejemplo.com/imagen.jpg"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm">
        </div>

        <div>
          <label for="cantidad" class="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Stock / Cantidad</label>
          <input type="number" id="cantidad" v-model.number="producto.Stock" placeholder="0" min="0"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm">
        </div>

        <div>
          <label for="precio" class="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Precio ($)</label>
          <input type="number" id="precio" v-model.number="producto.Precio" placeholder="0.00" min="0" step="0.01"
                 class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm">
        </div>
      </div>

      <div class="flex justify-end">
        <button @click="funGuardarProducto"
                class="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-6 py-2.5 rounded-lg transition-colors shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          Guardar Producto
        </button>
      </div>
    </div>

    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-gray-50 border-b border-gray-200 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <th class="px-6 py-3.5">Imagen</th>
            <th class="px-6 py-3.5">Nombre</th>
            <th class="px-6 py-3.5">Stock</th>
            <th class="px-6 py-3.5">Precio</th>
            <th class="px-6 py-3.5 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 text-sm text-gray-700">
          <tr v-if="!productos || productos.length === 0">
            <td colspan="5" class="px-6 py-10 text-center text-gray-400 italic">
              No hay productos registrados actualmente.
            </td>
          </tr>

          <tr v-for="(item, index) in productos" :key="index" class="hover:bg-gray-50/75 transition-colors">
            <td class="px-6 py-3">
              <div class="h-12 w-12 rounded-lg bg-gray-100 border overflow-hidden flex items-center justify-center">
                <img v-if="item.Imagen" :src="item.Imagen" :alt="item.Nombre" class="h-full w-full object-cover">
                <span v-else class="text-xs text-gray-400">Sin foto</span>
              </div>
            </td>
            <td class="px-6 py-3 font-medium text-gray-900">{{ item.Nombre }}</td>
            <td class="px-6 py-3">
              <span :class="item.Stock > 0 ? 'bg-green-50 text-green-700 ring-1 ring-green-600/20' : 'bg-red-50 text-red-700 ring-1 ring-red-600/20'" 
                    class="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium">
                {{ item.Stock }} u.
              </span>
            </td>
            <td class="px-6 py-3 font-semibold text-gray-800">${{ item.Precio }}</td>
            <td class="px-6 py-3">
              <div class="flex items-center justify-center gap-2">
                <button @click="funEditar(item)" 
                        class="text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 font-medium px-3 py-1.5 rounded-md transition text-xs">
                  Editar
                </button>
                <button @click="funEliminar(index)" 
                        class="text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 font-medium px-3 py-1.5 rounded-md transition text-xs">
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script setup>
        import { onMounted, onUpdated, ref } from 'vue';

        //JSON generado
        const productos = ref([])

        //Objeto  - los datos que ingresamos del producto
        const producto = ref({})

        const edicion = ref(false)

        onMounted(() => {
        //alert("Cargando producto...")
        funListar()
        });

        // estamos usando localstorage del propio navegador para almacenar datos:
        function funListar(){       
            const datos = localStorage.getItem("productos") || "[]"     
            productos.value = JSON.parse(datos);      
            //JSON.parse() convierte ese string de texto en un array/objeto real de JavaScript que Vue puede usar                  
        }

        function funGuardarProducto() {
            // Validación básica: evitar campos vacíos>
            if (!producto.value.Nombre) return; 

            if(edicion.value){                              // si estamos editando
                producto.value = {}                         // al guardar simplemente deja en blanco los campos
                edicion.value = false                       // Y termina la edicion
            }else{                                          // De lo contrario, no es edicion sino creacion:
                const nuevoProd = producto.value            // Nuevo producto recibe producto
                productos.value.push(nuevoProd)             // Productos recibe producto
                producto.value = {}    
            }

            localStorage.setItem("productos",JSON.stringify(productos.value))
            // JSON.stringify(productos.value) = 
            // Convierte ese array real en un string de texto, porque localStorage solo puede guardar texto
        }   
            
        function funEditar(a){
            edicion.value = true;
            producto.value = a;
        }

        function funEliminar(b){
             productos.value.splice(b,1)   

        }


</script>