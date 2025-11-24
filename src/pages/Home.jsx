import styles from './Home.module.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Bem-vindo ao Vida Saudável</h1>
        <p className={styles.subtitle}>
          Seu portal de informações e dicas para alcançar uma rotina mais leve, equilibrada e cheia de bem-estar.
        </p>
      </header>

      <section className={styles.introduction}>
        <h2>Por que acessar o Vida Saudável?</h2>
        <p>
          Cuidar da saúde vai além de hábitos isolados — é um conjunto de escolhas diárias.
          Pensando nisso, reunimos conteúdos confiáveis e orientações práticas para ajudar você a
          adotar um estilo de vida mais saudável, fortalecer sua saúde física e mental,
          e encontrar o equilíbrio ideal para o seu dia a dia.
        </p>
      </section>

      <section className={styles.dicas}>
        <h2>Nossos Tópicos</h2>

        <Link to="/alimentacao-saudavel">
          <div className={styles.dicaItem}>
            <h3>Alimentação Saudável</h3>
            <p>
              Explore dicas de nutrição, receitas equilibradas e conteúdos que ajudam você a manter uma alimentação variada e nutritiva.
            </p>
          </div>
        </Link>

        <Link to="/atividades-fisicas">
          <div className={styles.dicaItem}>
            <h3>Atividades Físicas</h3>
            <p>
              Conheça exercícios simples e eficazes para inserir no seu dia a dia e melhorar sua disposição, força e qualidade de vida.
            </p>
          </div>
        </Link>

        <Link to="/bem-estar-mental">
          <div className={styles.dicaItem}>
            <h3>Bem-Estar Mental</h3>
            <p>
              Aprenda técnicas de relaxamento, práticas de autocuidado e estratégias para reduzir o estresse e fortalecer sua saúde emocional.
            </p>
          </div>
        </Link>
      </section>
    </div>
  );
}

export default Home;
