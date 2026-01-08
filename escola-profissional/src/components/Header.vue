<template>
  <header class="header">
    <h1 class="logo">EscolaTech</h1>

    <nav>
      <RouterLink to="/">Início</RouterLink>
      <RouterLink to="/cursos">Cursos</RouterLink>
      <RouterLink to="/contato">Contato</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 20px 40px;
  background: rgba(2, 6, 23, 0.8);
  backdrop-filter: blur(12px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
}

.logo {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--primary);
}

nav {
  display: flex;
  gap: 30px;
}

a {
  color: var(--text);
  text-decoration: none;
  font-weight: 500;
  position: relative;
}

a::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  background: var(--primary);
  bottom: -6px;
  left: 0;
  transition: 0.3s;
}

a:hover::after,
a.router-link-active::after {
  width: 100%;
}

@media (max-width: 768px) {
  .header {
    padding: 15px 20px;
  }

  nav {
    gap: 15px;
  }

  h1 {
    font-size: 2.2rem;
  }
}

</style>
