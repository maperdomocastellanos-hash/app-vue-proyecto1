import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
plugins: [vue()],
base: '/app-vue-proyecto1/', 
// Linea indispensable, puede lleva el nombre del repositorio de GIT
// https://www.google.com/search?q=vue+npm+run+build+subfolder&sca_esv=92ee84404c7b4ca1&rlz=1C1CHBD_esHN1093HN1093&biw=1163&bih=574&sxsrf=APpeQnvqh3fJZzGqDITDTUp1rZ8MzNOG6w%3A1783259435793&ei=K2FKatKFMO6tmtkP98KvkA8&ved=0ahUKEwiSx9mJ17uVAxXuliYFHXfhC_IQ4dUDCBA&uact=5&oq=vue+npm+run+build+subfolder&gs_lp=Egxnd3Mtd2l6LXNlcnAiG3Z1ZSBucG0gcnVuIGJ1aWxkIHN1YmZvbGRlcjIFECEYoAFIoBdQrwNY1RRwAXgBkAEAmAGYAaAB_weqAQMwLji4AQPIAQD4AQGYAgmgAroIwgIKEAAYRxjWBBiwA8ICBxAjGK4CGCfCAggQABiABBiiBMICBRAAGO8FwgIIEAAYiQUYogTCAgQQIxgnwgIHECEYChigAZgDAIgGAZAGCJIHAzEuOKAHsw-yBwMwLji4B7AIwgcFMC40LjXIBx-ACAE&sclient=gws-wiz-serp
})


