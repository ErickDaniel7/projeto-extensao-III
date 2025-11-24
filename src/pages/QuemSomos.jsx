import Profile from '../components/Profile';
import styles from './QuemSomos.module.css';

function QuemSomos() {
  return (
    <div className={styles.container}>
      <div className={styles.unipar}>
        <img src="/unipar.png" alt="Unipar Logo" />
        <h1 className={styles.title}>Quem Somos</h1>
      </div>
      <p className={styles.description}>Conheça nossa equipe:</p>
      <div className={styles.profilesContainer}>
        <Profile
          imagem="/pessoa-erick.png"
          nome="Erick Daniel Teixeira Vier"
          curso="Análise e Desenvolvimento de Sistemas"
          githubNick="ErickDaniel7"
        />
      </div>
    </div>
  );
}

export default QuemSomos;
