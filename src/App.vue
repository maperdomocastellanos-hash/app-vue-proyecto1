<template>
  <div class="app-container">
    <nav class="navbar">
      <div class="nav-links">
        <RouterLink to="/" class="nav-item">INICIO</RouterLink>
        <RouterLink to="/Productos" class="nav-item">PRODUCTOS</RouterLink>
        <RouterLink to="/Blog" class="nav-item">BLOG</RouterLink>
      </div>
      
      <div class="nav-auth">
        <RouterLink to="/Login" class="nav-item login-btn">LOGIN</RouterLink>
      </div>
    </nav>

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* Contenedor principal */
.app-container {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  min-height: 100vh;
  background-color: #f8f9fa;
}

/* Barra de navegación */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.nav-links {
  display: flex;
  gap: 1.5rem;
}

/* Enlaces de navegación comunes */
.nav-item {
  text-decoration: none;
  color: #4a5568;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  transition: color 0.3s ease, border-color 0.3s ease;
  padding: 0.5rem 0.2rem;
  border-bottom: 2px solid transparent;
}

/* Efecto Hover */
.nav-item:hover {
  color: #3182ce; /* Azul moderno */
}

/* Clase automática de Vue Router para el enlace activo */
.router-link-active:not(.login-btn) {
  color: #3182ce;
  border-bottom: 2px solid #3182ce;
}

/* Estilo especial para el botón de Login */
.login-btn {
  border: 1px solid #3182ce;
  padding: 0.5rem 1.2rem;
  border-radius: 6px;
  color: #3182ce;
  transition: all 0.3s ease;
}

.login-btn:hover, 
.router-link-active.login-btn {
  background-color: #3182ce;
  color: #ffffff;
}

/* Contenedor del contenido inferior */
.content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
</style>