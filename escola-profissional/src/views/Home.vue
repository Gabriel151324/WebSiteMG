<template>
       <section class="hero">
              <div class="hero-content">
                     <h1>Educação técnica que transforma futuros</h1>
                     <p>
                            Formação profissional focada no mercado de trabalho, com ensino
                            prático e professores experientes.
                     </p>

                     <div class="hero-actions">
                            <RouterLink to="/cursos" class="btn primary">
                                   Ver cursos
                            </RouterLink>
                            <RouterLink to="/contato" class="btn outline">
                                   Fale conosco
                            </RouterLink>
                     </div>
              </div>
       </section>

       <section class="features">
              <h2>Por que estudar conosco?</h2>

              <div class="grid">
                     <div class="card">
                            <h3>Ensino prático</h3>
                            <p>Aulas focadas na realidade do mercado.</p>
                     </div>

                     <div class="card">
                            <h3>Professores experientes</h3>
                            <p>Profissionais atuantes na área.</p>
                     </div>

                     <div class="card">
                            <h3>Certificação reconhecida</h3>
                            <p>Valorização real no currículo.</p>
                     </div>
              </div>
       </section>

       <section class="courses">
              <h2>Cursos Técnicos</h2>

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
                                   Ver detalhes
                            </RouterLink>
                     </div>
              </div>
       </section>


       <section class="about">
              <div class="about-content">
                     <h2>Sobre a escola</h2>
                     <p>
                            Somos uma instituição focada em capacitar alunos para o mercado
                            de trabalho, unindo teoria, prática e valores.
                     </p>
              </div>
       </section>

       <section class="stats">
              <div class="stat">
                     <h3>+10</h3>
                     <p>Anos de atuação</p>
              </div>
              <div class="stat">
                     <h3>+2.000</h3>
                     <p>Alunos formados</p>
              </div>
              <div class="stat">
                     <h3>90%</h3>
                     <p>Empregabilidade</p>
              </div>
       </section>

       <section class="cta">
              <h2>Invista no seu futuro hoje</h2>
              <RouterLink to="/contato" class="btn primary">
                     Entrar em contato
              </RouterLink>
       </section>

</template>

<script setup>
import { cursos } from '../data/cursos'
</script>

<style scoped>
.hero {
       min-height: 100vh;
       display: flex;
       align-items: center;
       padding: 120px 60px;
}

.hero-content {
       max-width: 650px;
}

.hero-actions {
       display: flex;
       gap: 20px;
       margin-top: 30px;
}

h1 {
       font-size: 3rem;
       margin-bottom: 20px;
       line-height: 1.2;
}

p {
       font-size: 1.1rem;
       color: var(--muted);
       margin-bottom: 30px;
}

.btn {
       display: inline-block;
       padding: 14px 28px;
       background: linear-gradient(90deg, var(--primary), var(--secondary));
       color: #020617;
       font-weight: 600;
       border-radius: 8px;
       text-decoration: none;
       transition: transform 0.3s, box-shadow 0.3s;
}

.btn:hover {
       transform: translateY(-3px);
       box-shadow: 0 10px 30px rgba(56, 189, 248, 0.4);
}

.features {
       padding: 100px 60px;
       text-align: center;
}

.features h2 {
       font-size: 2.2rem;
       margin-bottom: 50px;
}

.grid {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
       gap: 30px;
}

.card {
       padding: 30px;
       background: rgba(15, 23, 42, 0.6);
       border-radius: 16px;
       transition: transform 0.3s;
}

.card:hover {
       transform: translateY(-6px);
}

.courses {
       padding: 100px 60px;
}

.courses h2 {
       text-align: center;
       font-size: 2.3rem;
       margin-bottom: 60px;
}

.courses-grid {
       display: grid;
       grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
       gap: 40px;
}

.course-card {
       position: relative;
       padding: 35px;
       border-radius: 20px;
       background: linear-gradient(180deg,
                     rgba(15, 23, 42, 0.9),
                     rgba(2, 6, 23, 0.9));
       border: 1px solid rgba(56, 189, 248, 0.15);
       transition: transform 0.4s, box-shadow 0.4s;
       overflow: hidden;
}

.course-card::before {
       content: '';
       position: absolute;
       inset: 0;
       background: radial-gradient(circle at top,
                     rgba(56, 189, 248, 0.15),
                     transparent 60%);
       opacity: 0;
       transition: opacity 0.4s;
}

.course-card:hover::before {
       opacity: 1;
}

.course-card:hover {
       transform: translateY(-10px);
       box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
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
       font-size: 1.4rem;
       margin-bottom: 12px;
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
       display: inline-block;
       padding: 12px 24px;
       border-radius: 10px;
       background: linear-gradient(90deg,
                     var(--primary),
                     var(--secondary));
       color: #020617;
       font-weight: 600;
       text-decoration: none;
       transition: transform 0.3s, box-shadow 0.3s;
}

.course-btn:hover {
       transform: translateY(-2px);
       box-shadow: 0 10px 25px rgba(56, 189, 248, 0.4);
}

.about {
       padding: 120px 60px;
       background: linear-gradient(90deg, rgba(56, 189, 248, 0.1), transparent);
}

.about-content {
       max-width: 700px;
}

.stats {
       display: flex;
       justify-content: space-around;
       padding: 80px 60px;
       text-align: center;
}

.stat h3 {
       font-size: 2.5rem;
       color: var(--primary);
}

.cta {
       padding: 100px 60px;
       text-align: center;
}


@media (max-width: 768px) {
       section {
              padding: 80px 20px;
       }

       .stats {
              flex-direction: column;
              gap: 30px;
       }

       h1 {
              font-size: 2.2rem;
       }

       .courses {
              padding: 80px 20px;
       }

       .course-card {
              padding: 28px;
       }
}
</style>
