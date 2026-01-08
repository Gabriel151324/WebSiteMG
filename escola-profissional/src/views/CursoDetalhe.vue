<template>
  <section class="curso-detalhe" v-if="curso">
    <div class="header">
      <span class="badge">{{ curso.area }}</span>
      <h1>{{ curso.nome }}</h1>
      <p>{{ curso.descricao }}</p>
    </div>

    <div class="conteudo">
      <div class="info-box">
        <h3>Informações do curso</h3>
        <ul>
          <li><strong>Carga horária:</strong> {{ curso.carga }}</li>
          <li><strong>Certificação:</strong> Sim</li>
          <li><strong>Modalidade:</strong> Presencial</li>
        </ul>
      </div>

      <div class="info-box">
        <h3>O que você vai aprender</h3>
        <ul>
          <li v-for="item in curso.conteudo" :key="item">
            ✔ {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <RouterLink to="/contato" class="btn">
      Quero me matricular
    </RouterLink>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { cursos } from '../data/cursos'

const route = useRoute()

const curso = cursos.find(
  c => c.slug === route.params.slug
)
</script>

<style scoped>
.curso-detalhe {
  padding: 140px 60px;
  max-width: 1000px;
  margin: auto;
}

.header {
  margin-bottom: 60px;
}

.header h1 {
  font-size: 3rem;
  margin: 20px 0;
}

.header p {
  color: var(--muted);
  font-size: 1.1rem;
}

.conteudo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 60px;
}

.info-box {
  background: rgba(15, 23, 42, 0.7);
  padding: 30px;
  border-radius: 18px;
}

.info-box h3 {
  margin-bottom: 20px;
}

.info-box ul {
  list-style: none;
}

.info-box li {
  margin-bottom: 10px;
}

.btn {
  display: inline-block;
  padding: 16px 36px;
  border-radius: 12px;
  background: linear-gradient(
    90deg,
    var(--primary),
    var(--secondary)
  );
  color: #020617;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 768px) {
  .curso-detalhe {
    padding: 120px 20px;
  }

  .conteudo {
    grid-template-columns: 1fr;
  }

  .header h1 {
    font-size: 2.2rem;
  }
}
</style>