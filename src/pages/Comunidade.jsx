import { useState } from 'react';
import styles from './Comunidade.module.css';

function getFoto(foto) {
  return foto && foto.length > 0 ? foto : '/pessoaSemFoto.png';
}

const usuariosFixos = [
  {
    nome: 'Erick Daniel',
    foto: '/pessoa-erick.png',
    sobreMim: 'Gosto de manter uma vida equilibrada e saudável.'
  },
  {
    nome: 'Ana Clara',
    foto: '/pyetra-oliveira.png',
    sobreMim: 'Cuido da alimentação e pratico exercícios físicos regularmente.'
  },
  {
    nome: 'João Pedro',
    foto: '/joao-pedro.png',
    sobreMim: 'Treinar e viver bem faz parte da minha rotina.'
  },
  {
    nome: 'Maria Eduarda',
    foto: '/maria-eduarda.png',
    sobreMim: 'Procuro manter a mente leve e o corpo ativo.'
  },
  {
    nome: 'Carlos Gabriel',
    foto: '/carlos-gabriel.png',
    sobreMim: 'Busco uma vida saudável com esporte e boa alimentação.'
  },
  {
    nome: 'Letícia Moraes',
    foto: '/leticia-moraes.png',
    sobreMim: 'Acredito que pequenos hábitos constroem grandes resultados.'
  },
  {
    nome: 'Rafael Augusto',
    foto: '/rafael-augusto.png',
    sobreMim: 'Sempre buscando evoluir através do esporte e disciplina.'
  },
  {
    nome: 'Isabella Ferreira',
    foto: '/isabella-ferreira.png',
    sobreMim: 'Saúde e bem-estar são minhas prioridades todos os dias.'
  },
  {
    nome: 'Gustavo Henrique',
    foto: '/gustavo-henrique.png',
    sobreMim: 'Gosto de treinar e manter uma rotina ativa e equilibrada.'
  },
  {
    nome: 'Larissa Souza',
    foto: '/larissa-souza.png',
    sobreMim: 'Amo cuidar da saúde física e mental através de atividades leves.'
  }
];

function Comunidade() {
  const [popupIdx, setPopupIdx] = useState(null);
  const usuarios = usuariosFixos;

  return (
    <div className={styles.container}>
      <div className={styles.vida}>
        <h1 className={styles.title}>Comunidade</h1>
        <img src="/logo.png" alt="Vida Saudável" />
      </div>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Público-Alvo</h2>
        <p>
          O Vida Saudável é voltado a todas as pessoas que desejam melhorar sua saúde
          e qualidade de vida por meio de informações simples, confiáveis e acessíveis.
          Entre os principais públicos, destacam-se:
        </p>
        <ul className={styles.list}>
          <li>Jovens e adultos em busca de orientações sobre bem-estar e hábitos saudáveis.</li>
          <li>Profissionais e estudantes da área da saúde interessados em conteúdos educativos.</li>
          <li>Pessoas que desejam mudar a rotina e adotar um estilo de vida mais equilibrado.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.subtitle}>Benefícios e Contribuições</h2>
        <p>
          Acreditamos que o acesso à informação é fundamental para a promoção da saúde.
          Por isso, o Vida Saudável contribui com a comunidade ao:
        </p>
        <ul className={styles.list}>
          <li>Estimular a prevenção de doenças por meio de hábitos saudáveis.</li>
          <li>Favorecer o cuidado com a saúde mental e física no dia a dia.</li>
          <li>Oferecer dicas e conteúdos confiáveis sobre bem-estar e qualidade de vida.</li>
          <li>Promover o engajamento comunitário e a troca de experiências positivas.</li>
        </ul>
      </section>

      <div className={styles.section}>
        <h2 className={styles.subtitle}>Nossa Comunidade</h2>
        <div className={styles.profileList}>
          {usuarios.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#888', padding: '1.5rem' }}>
              Nenhum usuário encontrado.
            </div>
          ) : (
            usuarios.map((usuario, idx) => (
              <div
                key={idx}
                className={styles.profileItem}
                onClick={() => setPopupIdx(idx)}
                tabIndex={0}
                aria-label={`Ver perfil de ${usuario.nome}`}
              >
                <img
                  className={styles.profileImg}
                  src={getFoto(usuario.foto)}
                  alt={usuario.nome}
                />
                <div className={styles.profileInfo}>
                  <div className={styles.profileName}>{usuario.nome}</div>
                  <div className={styles.profileSobre}>{usuario.sobreMim}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {popupIdx !== null && (
        <div className={styles.popupOverlay} onClick={() => setPopupIdx(null)}>
          <div
            className={styles.popupContent}
            onClick={e => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              className={styles.popupClose}
              onClick={() => setPopupIdx(null)}
              aria-label="Fechar"
            >
              &times;
            </button>
            <img
              className={styles.profileImg}
              src={getFoto(usuarios[popupIdx]?.foto)}
              alt={usuarios[popupIdx]?.nome}
              style={{ marginBottom: 12 }}
            />
            <div
              className={styles.profileName}
              style={{ fontSize: '1.3rem', marginBottom: 8 }}
            >
              {usuarios[popupIdx]?.nome}
            </div>
            <div
              className={styles.profileSobre}
              style={{ fontSize: '1.05rem' }}
            >
              {usuarios[popupIdx]?.sobreMim}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Comunidade;
