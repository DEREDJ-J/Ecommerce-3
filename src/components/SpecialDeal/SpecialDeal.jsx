import { useState, useEffect } from 'react'
import { icons } from '../../assets/icons'
import css from './SpecialDeal.module.scss'

const INITIAL_TIME = 3599 // 0:59:59 в секундах

const SpecialDeal = ({ onRemove }) => {
  const [seconds, setSeconds] = useState(INITIAL_TIME)
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    let interval = null
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [isActive, seconds])

  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600)
    const m = Math.floor((totalSeconds % 3600) / 60)
    const s = totalSeconds % 60
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const handleRestart = () => {
    setSeconds(INITIAL_TIME)
    if (seconds === 0) setIsActive(true)
  }

  const isExpired = seconds === 0

  return (
    <div className={css.specialDeal}>
      <div className={css.header}>
        <i>{icons.clock()}</i>
        <h4>Special Deal!</h4>
      </div>

      <p>Register now to unlock exclusive offers and discounts</p>

      <div className={css.timerContainer}>
        <p>Offer expires in:</p>
        <strong className={isExpired ? css.expiredText : ''}>
          {isExpired ? 'таймер истёк' : formatTime(seconds)}
        </strong>
      </div>

      <div className={css.controls}>
        <button
          className={css.timerBtn}
          onClick={() => setIsActive(!isActive)}
          disabled={isExpired}
        >
          {isActive ? 'стоп' : 'возобновить'}
        </button>

        <button
          className={`${css.timerBtn} ${isExpired ? css.restartHighlight : ''}`}
          onClick={handleRestart}
        >
          рестарт
        </button>
      </div>

      <i className={css.cross} onClick={onRemove}>
        {icons.cross()}
      </i>
    </div>
  )
}

export default SpecialDeal
