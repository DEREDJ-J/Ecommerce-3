import { useState } from 'react'
import css from './Slider.module.scss'
import { icons } from '../../assets/icons'
import { useMemo } from 'react'

const ImageSlider = ({ images, isSpecialOffer, isHovered, setIsHovered }) => {
  const [currentImage, setCurrentImage] = useState(0)

  const lastIndex = useMemo(() => {
    return images.length - 1
  }, [images])

  function nextImage() {
    if (currentImage === lastIndex) {
      setCurrentImage(0)
      return
    }
    setCurrentImage((prev) => ++prev)
    return
  }

  function prevImage() {
    if (currentImage === 0) {
      setCurrentImage(lastIndex)
      return
    }
    setCurrentImage((prev) => --prev)
    return
  }

  return (
    <div className={css.imageSlider}>
      {isSpecialOffer && <SpecialOfferBar />}
      {isHovered && <LikeButton />}
      <img src={images[currentImage]} />
      {images.length > 1 && isHovered && (
        <button onClick={prevImage} className={css.sliderButton}>
          {'<'}
        </button>
      )}
      {images.length > 1 && isHovered && (
        <button onClick={nextImage} className={css.sliderButton}>
          {'>'}
        </button>
      )}
    </div>
  )
}

const SpecialOfferBar = () => {
  return <span className={css.specialOffer}>Special Offer</span>
}

const LikeButton = () => {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <button onClick={() => setIsLiked((prev) => !prev)} className={constructClassname(isLiked)}>
      {icons.heart()}
    </button>
  )
}

const constructClassname = (isLiked) => {
  if (isLiked) {
    return css.likeButton + ' ' + css.isLiked
  }
  return css.likeButton
}

export { ImageSlider }
