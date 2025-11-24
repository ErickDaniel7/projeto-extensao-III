import React, { useState, useEffect } from 'react';
import styles from './BemEstarMental.module.css';

const questions = [
  { id: 1, text: 'Como você avalia seu nível de estresse hoje?' },
  { id: 2, text: 'Como foi a qualidade do seu sono na última noite?' },
  { id: 3, text: 'Como está seu nível de concentração nas atividades do dia a dia?' },
  { id: 4, text: 'Com que frequência você tem se sentido ansioso(a)?' },
  { id: 5, text: 'Você sente que consegue relaxar com facilidade?' },
  { id: 6, text: 'Como você avalia seu humor na maior parte do tempo?' },
  { id: 7, text: 'Com que frequência você pratica atividades físicas?' },
  { id: 8, text: 'Como você avalia a qualidade das suas interações sociais?' },
  { id: 9, text: 'Você costuma reservar tempo para hobbies e momentos de lazer?' },
  { id: 10, text: 'Você sente que tem energia para realizar as tarefas do seu dia?' }
];

const quotes = [
  '“A saúde mental não é um destino, mas uma jornada diária.”',
  '“Pequenas pausas podem renovar grandes corações.”',
  '“Respirar fundo é o primeiro passo para acalmar a mente.”',
  '“Você merece um momento de paz hoje.”',
  '“Cuidar de si mesmo também é uma prioridade, não um luxo.”'
];

function BemEstarMental() {
  const [quote, setQuote] = useState('');
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const idx = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[idx]);
  }, []);

  function handleStart() {
    setStarted(true);
  }

  function handleChange(id, value) {
    setAnswers(prev => ({ ...prev, [id]: parseInt(value) }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (Object.keys(answers).length === questions.length) {
      setSubmitted(true);
    }
  }

  function handleRestart() {
    setStarted(false);
    setAnswers({});
    setSubmitted(false);
  }

  function calculateScore() {
    const total = Object.values(answers).reduce((sum, v) => sum + v, 0);
    return total / questions.length;
  }

  function getResult(score) {
    if (score <= 1.5)
      return {
        title: 'Muito Baixo',
        color: '#FF0000',
        paragraph:
          'Seu nível de bem-estar mental está bastante comprometido no momento. Isso merece atenção e cuidado. Você não precisa enfrentar tudo sozinho(a).',
        topics: [
          'Busque ajuda profissional, como psicólogo(a) ou médico(a), se possível.',
          'Procure organizar uma rotina de sono mais regular e de qualidade.',
          'Inclua pequenas pausas ao longo do dia para respirar, relaxar e desacelerar.'
        ]
      };
    if (score <= 2.5)
      return {
        title: 'Baixo',
        color: '#FFA500',
        paragraph:
          'Você pode estar enfrentando desafios emocionais que impactam seu dia a dia. Pequenas mudanças na rotina já podem trazer alívio e bem-estar.',
        topics: [
          'Reserve alguns minutos por dia para atividades que tragam prazer e relaxamento.',
          'Converse com alguém de confiança sobre como você tem se sentido.',
          'Experimente técnicas simples de respiração ou alongamento ao longo do dia.'
        ]
      };
    if (score <= 3.5)
      return {
        title: 'Moderado',
        color: '#FFD700',
        paragraph:
          'Seu bem-estar mental está relativamente estável, mas ainda há espaço para cuidar melhor de você.',
        topics: [
          'Inclua momentos de pausa intencional, meditação guiada ou oração, se fizer sentido para você.',
          'Mantenha uma rotina mínima de atividade física durante a semana.',
          'Anote conquistas e motivos de gratidão para fortalecer o lado positivo do seu dia.'
        ]
      };
    if (score <= 4.5)
      return {
        title: 'Bom',
        color: '#ADFF2F',
        paragraph:
          'Seu bem-estar mental está em um bom nível. É importante manter os hábitos que têm ajudado você a se sentir assim.',
        topics: [
          'Continue preservando seus momentos de descanso e lazer.',
          'Mantenha o equilíbrio entre estudo/trabalho e vida pessoal.',
          'Sempre que possível, compartilhe estratégias positivas com pessoas próximas.'
        ]
      };
    return {
      title: 'Muito Bom',
      color: '#32CD32',
      paragraph:
        'Você demonstra um ótimo nível de bem-estar mental neste momento. Continue cuidando de si e, se puder, incentive outras pessoas a fazer o mesmo.',
      topics: [
        'Mantenha suas práticas de autocuidado como parte da rotina, não só em momentos difíceis.',
        'Explore novas formas de relaxar e se desenvolver emocionalmente.',
        'Se sentir confortável, seja apoio e incentivo para quem está passando por momentos desafiadores.'
      ]
    };
  }

  const score = submitted ? calculateScore() : null;
  const result = submitted ? getResult(score) : null;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Bem-Estar Mental</h1>
      <p className={styles.quote}>{quote}</p>
      <p className={styles.intro}>
        Este questionário contém 10 perguntas rápidas sobre seu estado emocional e seus hábitos diários.
        Ao final, você receberá um retorno com orientações gerais para refletir sobre seu bem-estar mental.
        Lembre-se: esta ferramenta não substitui uma avaliação profissional.
      </p>

      {!started && !submitted && (
        <button onClick={handleStart} className={styles.startButton}>
          Iniciar Avaliação
        </button>
      )}

      {started && !submitted && (
        <form onSubmit={handleSubmit} className={styles.form}>
          {questions.map(q => (
            <div key={q.id} className={styles.question}>
              <label className={styles.label}>{q.text}</label>
              <select
                value={answers[q.id] || ''}
                onChange={e => handleChange(q.id, e.target.value)}
                className={styles.select}
                required
              >
                <option value="" disabled>
                  Selecione (1–5)
                </option>
                <option value="1">1 - Muito baixo</option>
                <option value="2">2 - Baixo</option>
                <option value="3">3 - Moderado</option>
                <option value="4">4 - Bom</option>
                <option value="5">5 - Muito bom</option>
              </select>
            </div>
          ))}
          <button type="submit" className={styles.button}>
            Ver Resultado
          </button>
        </form>
      )}

      {submitted && result && (
        <div
          className={styles.resultBox}
          style={{ borderColor: result.color }}
        >
          <h2
            className={styles.resultTitle}
            style={{ color: result.color }}
          >
            Nível de bem-estar: {result.title}
          </h2>
          <p className={styles.resultParagraph}>{result.paragraph}</p>
          <ul className={styles.topics}>
            {result.topics.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            💡 Se você está passando por um momento muito difícil ou pensando em se machucar, procure ajuda
            imediatamente com um profissional de saúde, familiar, amigo ou serviço de apoio emocional da sua região.
          </p>
          <button onClick={handleRestart} className={styles.restartButton}>
            Reiniciar Avaliação
          </button>
        </div>
      )}

      <div className={styles.extraInfo}>
        <h3>Dica Extra</h3>
        <p>
          Manter um diário de gratidão pode ajudar a direcionar o foco para aspectos positivos da sua rotina.
          Experimente anotar, todos os dias, três coisas pelas quais você se sente grato(a).
        </p>
      </div>
    </div>
  );
}

export default BemEstarMental;
