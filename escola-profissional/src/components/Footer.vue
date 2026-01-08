<template>
  <footer class="footer">
    <div class="footer-grid">
      <!-- IDENTIDADE -->
      <div class="footer-col">
        <h3 class="logo">Escola Profissionalizante</h3>
        <p>
          Formação técnica de qualidade, preparando alunos
          para o mercado de trabalho.
        </p>
      </div>

      <!-- NAVEGAÇÃO -->
      <div class="footer-col">
        <h4>Navegação</h4>
        <RouterLink to="/">Início</RouterLink>
        <RouterLink to="/cursos">Cursos</RouterLink>
        <RouterLink to="/contato">Contato</RouterLink>
      </div>

      <!-- CURSOS -->
      <div class="footer-col">
        <h4>Cursos</h4>
        <RouterLink to="/cursos/desenvolvimento-de-sistemas">
          Desenvolvimento de Sistemas
        </RouterLink>
        <RouterLink to="/cursos/contabilidade">
          Contabilidade
        </RouterLink>
        <RouterLink to="/cursos/multimidia">
          Multimídia
        </RouterLink>
        <RouterLink to="/cursos/redes-de-computadores">
          Redes de Computadores
        </RouterLink>
      </div>

      <!-- CONTATO -->
      <div class="footer-col">
        <h4>Contato</h4>
        <p>📍 Sua cidade - UF</p>
        <p>📞 (00) 00000-0000</p>
        <p>✉ contato@escola.com</p>
      </div>
    </div>

    <div class="footer-bottom">
      © {{ new Date().getFullYear() }} Escola Profissionalizante.
      Todos os direitos reservados.
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #020617;
  padding: 80px 60px 30px;
  margin-top: 100px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 50px;
  margin-bottom: 40px;
}

.footer-col h3.logo {
  color: var(--primary);
  font-size: 1.3rem;
  margin-bottom: 20px;
}

.footer-col h4 {
  margin-bottom: 20px;
}

.footer-col p,
.footer-col a {
  color: var(--muted);
  text-decoration: none;
  display: block;
  margin-bottom: 10px;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.footer-col a:hover {
  color: var(--primary);
}

.footer-bottom {
  text-align: center;
  font-size: 0.85rem;
  color: var(--muted);
  border-top: 1px solid rgba(148, 163, 184, 0.2);
  padding-top: 20px;
}
</style>
