import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './AtividadesFisicas.module.css'

const metValues = {
    'Caminhada Leve': 3,
    'Corrida Leve': 7,
    'Ciclismo': 6,
    'Musculação': 5,
    'Yoga': 2.5
}

const activityTips = [
    'Alongue-se antes e depois do exercício para reduzir o risco de lesões.',
    'Mantenha-se hidratado ao longo do dia, principalmente antes e após o treino.',
    'Combine exercícios aeróbicos e de fortalecimento muscular para melhores resultados.',
    'Aumente a intensidade e a duração das atividades aos poucos, conforme sua evolução.',
    'Respeite seus limites e, se sentir dor intensa ou mal-estar, interrompa o exercício.'
]

function AtividadesFisicas() {
    const [peso, setPeso] = useState('')
    const [duracao, setDuracao] = useState('')
    const [atividade, setAtividade] = useState('Caminhada Leve')
    const [calorias, setCalorias] = useState(null)

    const [imcInput, setImcInput] = useState('')
    const [imcSuggestion, setImcSuggestion] = useState('Calcule seu IMC para obter sugestões de atividades mais adequadas ao seu perfil.')

    const [randomTip, setRandomTip] = useState('')

    useEffect(() => {
        const idx = Math.floor(Math.random() * activityTips.length)
        setRandomTip(activityTips[idx])
    }, [])

    function calcularGasto(e) {
        e.preventDefault()
        const p = parseFloat(peso)
        const d = parseFloat(duracao)
        const met = metValues[atividade]
        if (!p || !d) return
        const gasto = met * p * (d / 60)
        setCalorias(gasto.toFixed(0))
    }

    function getSuggestion(imc) {
        if (!imc) return 'Digite seu IMC ou calcule na seção de Alimentação Saudável para receber sugestões personalizadas.'
        const valor = parseFloat(imc)
        if (isNaN(valor)) return 'Insira um número válido de IMC.'
        if (valor < 18.5) return 'Com IMC abaixo do ideal, dê preferência a atividades de menor impacto e foque em fortalecimento muscular leve e progressivo.'
        if (valor < 25) return 'Com IMC dentro da faixa ideal, busque equilibrar atividades aeróbicas (caminhada, corrida, bike) com exercícios de força (musculação, funcional).'
        return 'Com IMC elevado, priorize exercícios de baixo impacto, como caminhada, bicicleta ergométrica ou hidroginástica, aumentando a intensidade gradualmente e, se possível, com orientação profissional.'
    }

    useEffect(() => {
        setImcSuggestion(getSuggestion(imcInput))
    }, [imcInput])

    return (
        <div className={styles.container}>
            <div className={styles.hero}>
                <h1 className={styles.title}>Atividades Físicas</h1>
                <p className={styles.subtitle}>
                    Manter-se ativo é essencial para a saúde do corpo e da mente.{' '}
                    <Link to="/alimentacao-saudavel" className={styles.link}>
                        Calcule seu IMC
                    </Link>{' '}
                    e use esse valor como referência para planejar melhor seus exercícios.
                </p>
            </div>

            <section className={styles.section}>
                <h2>Calculadora de Gasto Calórico</h2>
                <form onSubmit={calcularGasto} className={styles.form}>
                    <input
                        type="number"
                        step="0.1"
                        placeholder="Peso (kg)"
                        value={peso}
                        onChange={e => setPeso(e.target.value)}
                        className={styles.input}
                    />
                    <input
                        type="number"
                        placeholder="Duração (min)"
                        value={duracao}
                        onChange={e => setDuracao(e.target.value)}
                        className={styles.input}
                    />
                    <select
                        value={atividade}
                        onChange={e => setAtividade(e.target.value)}
                        className={styles.select}
                    >
                        {Object.keys(metValues).map(act => (
                            <option key={act} value={act}>{act}</option>
                        ))}
                    </select>
                    <button type="submit" className={styles.button}>Calcular</button>
                </form>
                {calorias && (
                    <p className={styles.result}>
                        Você gastou aproximadamente <strong>{calorias} kcal</strong>.
                    </p>
                )}
            </section>

            <section className={styles.section}>
                <h2>Dicas Baseadas no Seu IMC</h2>
                <input
                    type="number"
                    step="0.1"
                    placeholder="Digite seu IMC"
                    value={imcInput}
                    onChange={e => setImcInput(e.target.value)}
                    className={styles.input}
                />
                <p className={styles.suggestion}>{imcSuggestion}</p>
            </section>

            <section className={styles.section}>
                <h2>Dica para você:</h2>
                <p className={styles.tip}>{randomTip}</p>
            </section>
        </div>
    )
}

export default AtividadesFisicas
