jsx
import React, { useState, useEffect } from 'react'
import css from './Timer.module.scss'

const INITIAL_TIME = 3599 // 0:59:59 в секундах

const Timer = ({ onRemove }) => {
  const [seconds, setSeconds] = useState(INITIAL_TIME)
  const [isActive, setIsActive] = useState(true)

  // Основной эффект таймера
  useEffect(() => {
    let interval = null

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }

    // Очистка при размонтировании (предотвращает утечку памяти)
    return () => clearInterval(interval)
  }, [isActive, seconds])

  // Функция форматирования H:MM:SS
  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const secs = totalSeconds % 60

    const mm = String(minutes).padStart(2, '0')
    const ss = String(secs).padStart(2, '0')

    return `${hours}:${mm}:${ss}`
  }

  const handleRestart = () => {
    setSeconds(INITIAL_TIME)
    // Если таймер истек, при рестарте он должен запуститься автоматически
    if (seconds === 0) {
      setIsActive(true)
    }
  }

  const isExpired = seconds === 0

  return (
    <div className={css.timerBlock}>
      <button className={css.closeBtn} onClick={onRemove}>
        ✕
      </button>

      <div className={css.display}>{isExpired ? 'Таймер истёк' : formatTime(seconds)}</div>

      <div className={css.actions}>
        <button className={css.btn} onClick={() => setIsActive(!isActive)} disabled={isExpired}>
          {isActive ? 'Стоп' : 'Возобновить'}
        </button>

        <button className={`${css.btn} ${isExpired ? css.highlight : ''}`} onClick={handleRestart}>
          Рестарт
        </button>
      </div>
    </div>
  )
}

export default Timer
