<template>
  <section class="contato-page">
    <!-- HEADER -->
    <div class="page-header">
      <h1>Contato</h1>
      <p>
        Entre em contato conosco para mais informações
        sobre os cursos e matrículas.
      </p>
    </div>

    <!-- CONTEÚDO -->
    <div class="contato-grid">
      <!-- INFO -->
      <div class="info">
        <h3>Informações</h3>

        <p>📍 Sua cidade - UF</p>
        <p>📞 (00) 00000-0000</p>
        <p>✉ contato@escola.com</p>

        <div class="horario">
          <strong>Horário de atendimento:</strong>
          <p>Segunda a Sexta — 08h às 17h</p>
        </div>
      </div>

      <!-- FORMULÁRIO -->
      <form class="form">
        <h3>Envie uma mensagem</h3>

        <input type="text" placeholder="Nome completo" required />
        <input type="email" placeholder="E-mail" required />
        <input type="tel" placeholder="Telefone" />

        <textarea
          rows="4"
          placeholder="Sua mensagem"
          required
        ></textarea>

        <button type="submit">
          Enviar mensagem
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contato-page {
  padding: 140px 60px 100px;
}

.page-header {
  max-width: 700px;
  margin-bottom: 80px;
}

.page-header h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.page-header p {
  color: var(--muted);
  font-size: 1.1rem;
}

.contato-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

/* INFO */
.info {
  background: rgba(15, 23, 42, 0.7);
  padding: 35px;
  border-radius: 20px;
}

.info h3 {
  margin-bottom: 20px;
}

.info p {
  margin-bottom: 12px;
  color: var(--muted);
}

.horario {
  margin-top: 30px;
}

/* FORM */
.form {
  background: rgba(2, 6, 23, 0.8);
  padding: 35px;
  border-radius: 20px;
}

.form h3 {
  margin-bottom: 25px;
}

.form input,
.form textarea {
  width: 100%;
  margin-bottom: 15px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  background: transparent;
  color: var(--text);
  font-size: 0.95rem;
}

.form input::placeholder,
.form textarea::placeholder {
  color: var(--muted);
}

.form input:focus,
.form textarea:focus {
  outline: none;
  border-color: var(--primary);
}

.form button {
  margin-top: 10px;
  padding: 14px;
  width: 100%;
  border-radius: 12px;
  border: none;
  background: linear-gradient(
    90deg,
    var(--primary),
    var(--secondary)
  );
  color: #020617;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.form button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(56, 189, 248, 0.4);
}

@media (max-width: 768px) {
  .contato-page {
    padding: 120px 20px 80px;
  }

  .contato-grid {
    grid-template-columns: 1fr;
  }

  .page-header h1 {
    font-size: 2.2rem;
  }
}

</style>
