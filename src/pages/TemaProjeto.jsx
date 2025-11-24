import styles from './TemaProjeto.module.css';

function TemaProjeto() {
  return (
    <div className={styles.container}>
      <div className={styles.vida}>
        <h1 className={styles.title}>Tema do Projeto</h1>
        <img src="/logo.png" alt="Vida Saudável" />
      </div>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Introdução ao Problema</h2>
        <p>
          Nos dias atuais, encontrar informações realmente confiáveis sobre saúde e bem-estar pode ser um desafio.
          O excesso de conteúdos disponíveis na internet, muitas vezes sem curadoria adequada, acaba gerando dúvidas
          e pode levar a hábitos incorretos ou prejudiciais.
        </p>
        <p>
          Diante disso, surge a necessidade de um espaço que reúna orientações claras, objetivas e verificadas,
          contribuindo para uma rotina mais saudável e equilibrada.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Justificativa</h2>
        <p>
          A escolha desse tema se fundamenta na importância da saúde como elemento essencial para o bem-estar físico,
          mental e emocional. Muitas pessoas enfrentam dificuldades relacionadas à má alimentação, sedentarismo,
          estresse e falta de conhecimento sobre práticas saudáveis.
        </p>
        <p>
          Assim, o projeto busca oferecer conteúdos acessíveis e educativos que incentivem escolhas mais conscientes
          e promovam melhorias significativas na qualidade de vida.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Relação com a Extensão Curricular</h2>
        <p>
          A extensão curricular tem como propósito aproximar o conhecimento acadêmico das necessidades reais da comunidade,
          permitindo que os estudantes vivenciem situações práticas e desenvolvam habilidades além da sala de aula.
        </p>
        <p>
          Por meio deste projeto, unimos teoria e prática, aplicando conhecimentos adquiridos para gerar impacto positivo,
          informar a população e estimular o aprendizado contínuo.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Objetivos do Projeto</h2>
        <ul className={styles.list}>
          <li>Disponibilizar conteúdos educativos sobre saúde, bem-estar e qualidade de vida.</li>
          <li>Promover hábitos equilibrados por meio de dicas verificadas e de fácil compreensão.</li>
          <li>Estimular práticas saudáveis relacionadas à alimentação, exercícios e autocuidado.</li>
          <li>Integrar o conhecimento acadêmico com ações práticas voltadas à comunidade.</li>
        </ul>
      </section>
    </div>
  );
}

export default TemaProjeto;
