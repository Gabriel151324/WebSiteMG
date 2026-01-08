<template>
       <section class="courses-page">
              <!-- HEADER -->
              <div class="page-header">
                     <h1>Nossos Cursos</h1>
                     <p>
                            Capacitação profissional focada no mercado de trabalho.
                     </p>
              </div>

              <!-- GRID DE CURSOS -->
              <div class="courses-grid">
                     <div class="course-card" v-for="curso in cursos" :key="curso.slug">
                            <span class="badge">{{ curso.area }}</span>

                            <h3>{{ curso.nome }}</h3>
                            <p>{{ curso.descricao }}</p>

                            <div class="course-info">
                                   <span>⏱ {{ curso.carga }}</span>
                                   <span>📜 Certificado</span>
                            </div>

                            <RouterLink :to="`/cursos/${curso.slug}`" class="course-btn">
                                   Mais detalhes
                            </RouterLink>
                     </div>
              </div>

       </section>
</template>

<script setup>
import { cursos } from '../data/cursos'
</script>

<style scoped>
.courses-page {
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

.courses-grid {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
       gap: 40px;
}

/* reaproveitando o card premium */
.course-card {
       position: relative;
       padding: 35px;
       border-radius: 20px;
       background: linear-gradient(180deg,
                     rgba(15, 23, 42, 0.9),
                     rgba(2, 6, 23, 0.9));
       border: 1px solid rgba(56, 189, 248, 0.15);
       transition: transform 0.4s, box-shadow 0.4s;
}

.course-card:hover {
       transform: translateY(-8px);
       box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
}

.badge {
       display: inline-block;
       padding: 6px 14px;
       border-radius: 999px;
       background: rgba(56, 189, 248, 0.15);
       color: var(--primary);
       font-size: 0.8rem;
       font-weight: 600;
       margin-bottom: 20px;
}

.course-card h3 {
       font-size: 1.5rem;
       margin-bottom: 14px;
}

.course-card p {
       color: var(--muted);
       margin-bottom: 25px;
}

.course-info {
       display: flex;
       gap: 20px;
       font-size: 0.9rem;
       margin-bottom: 30px;
}

.course-btn {
       text-decoration: none;
       padding: 12px 26px;
       border-radius: 10px;
       border: none;
       background: linear-gradient(90deg,
                     var(--primary),
                     var(--secondary));
       color: #020617;
       font-weight: 600;
       cursor: pointer;
}

@media (max-width: 768px) {
       .courses-page {
              padding: 120px 20px 80px;
       }

       .page-header h1 {
              font-size: 2.2rem;
       }
}
</style>