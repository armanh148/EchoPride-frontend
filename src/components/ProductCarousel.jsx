import React, { useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { carouselProducts } from '../data/products'
import { useProducts } from '../api'

export default function ProductCarousel() {
  const trackRef = useRef(null)
  const prevBtnRef = useRef(null)
  const nextBtnRef = useRef(null)

  const animateRef = useRef(null)

  const { items } = useProducts({ limit: 10, featured: 'true' }, carouselProducts)

  const list = items.map((p) => ({
    slug: p.slug,
    image: p.image,
    title: p.title,
    price: typeof p.price === 'string' ? p.price : `$${Number(p.price).toFixed(2)}`,
  }))
  const listKey = list.map((p) => p.slug).join('|')

  useEffect(() => {
    const track = trackRef.current
    const prevBtn = prevBtnRef.current
    const nextBtn = nextBtnRef.current
    if (!track || !prevBtn || !nextBtn) return

    const originalCards = Array.from(track.children)
    const totalOriginal = originalCards.length

    originalCards.forEach((card) => track.appendChild(card.cloneNode(true)))
    originalCards.forEach((card) => track.insertBefore(card.cloneNode(true), track.firstChild))

    const gap = 20
    const getCardWidth = () => {
      const card = track.children[0]
      return card ? card.offsetWidth + gap : 240
    }

    let currentX = -(totalOriginal * getCardWidth())
    let targetX = currentX
    let isDragging = false
    let dragStartX = 0
    let dragStartTranslate = 0
    let velocity = 0
    let lastDragX = 0
    let lastDragTime = 0
    let autoScrollActive = true
    const autoScrollSpeed = 0.6
    let animFrameId = null
    let isAnimatingSnap = false

    const setTransform = (x) => {
      track.style.transform = `translate3d(${x}px, 0, 0)`
    }

    const getLoopBounds = () => {
      const cardW = getCardWidth()
      const setWidth = totalOriginal * cardW
      return { setWidth, minX: -(2 * setWidth), maxX: 0 }
    }

    const wrapPosition = (x) => {
      const { setWidth } = getLoopBounds()
      if (x < -(2 * setWidth)) x += setWidth
      if (x > 0) x -= setWidth
      return x
    }

    const animate = () => {
      if (!isDragging) {
        if (isAnimatingSnap) {
          const diff = targetX - currentX
          if (Math.abs(diff) < 0.5) {
            currentX = targetX
            isAnimatingSnap = false
          } else {
            currentX += diff * 0.08
          }
        } else if (autoScrollActive) {
          currentX -= autoScrollSpeed
        } else if (Math.abs(velocity) > 0.3) {
          currentX += velocity
          velocity *= 0.95
        }
      }

      currentX = wrapPosition(currentX)
      targetX = wrapPosition(targetX)

      setTransform(currentX)
      animFrameId = requestAnimationFrame(animate)
    }

    const slideNext = () => {
      const cardW = getCardWidth()
      targetX = currentX - cardW
      isAnimatingSnap = true
      autoScrollActive = false
      setTimeout(() => {
        autoScrollActive = true
        isAnimatingSnap = false
      }, 800)
    }

    const slidePrev = () => {
      const cardW = getCardWidth()
      targetX = currentX + cardW
      isAnimatingSnap = true
      autoScrollActive = false
      setTimeout(() => {
        autoScrollActive = true
        isAnimatingSnap = false
      }, 800)
    }

    nextBtn.addEventListener('click', slideNext)
    prevBtn.addEventListener('click', slidePrev)

    let hasMoved = false

    const onDragStart = (e) => {
      isDragging = true
      hasMoved = false
      autoScrollActive = false
      isAnimatingSnap = false
      velocity = 0
      track.classList.add('dragging')
      const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX
      dragStartX = clientX
      dragStartTranslate = currentX
      lastDragX = clientX
      lastDragTime = performance.now()
    }

    const onDragMove = (e) => {
      if (!isDragging) return
      const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX
      const delta = clientX - dragStartX
      if (Math.abs(delta) > 6) {
        hasMoved = true
        if (e.cancelable) e.preventDefault()
      }
      currentX = dragStartTranslate + delta

      const now = performance.now()
      const dt = now - lastDragTime
      if (dt > 0) {
        velocity = ((clientX - lastDragX) / dt) * 16
      }
      lastDragX = clientX
      lastDragTime = now
    }

    const onDragEnd = () => {
      if (!isDragging) return
      isDragging = false
      track.classList.remove('dragging')
      velocity = Math.max(-15, Math.min(15, velocity))
      setTimeout(() => {
        autoScrollActive = true
      }, 1500)
    }

    const onClickCapture = (e) => {
      if (hasMoved) {
        e.preventDefault()
        e.stopPropagation()
      }
    }

    track.addEventListener('click', onClickCapture, true)
    track.addEventListener('mousedown', onDragStart)
    window.addEventListener('mousemove', onDragMove)
    window.addEventListener('mouseup', onDragEnd)
    track.addEventListener('touchstart', onDragStart, { passive: false })
    window.addEventListener('touchmove', onDragMove, { passive: false })
    window.addEventListener('touchend', onDragEnd)

    animFrameId = requestAnimationFrame(animate)
    animateRef.current = () => cancelAnimationFrame(animFrameId)

    return () => {
      cancelAnimationFrame(animFrameId)
      nextBtn.removeEventListener('click', slideNext)
      prevBtn.removeEventListener('click', slidePrev)
      track.removeEventListener('click', onClickCapture, true)
      track.removeEventListener('mousedown', onDragStart)
      window.removeEventListener('mousemove', onDragMove)
      window.removeEventListener('mouseup', onDragEnd)
      track.removeEventListener('touchstart', onDragStart)
      window.removeEventListener('touchmove', onDragMove)
      window.removeEventListener('touchend', onDragEnd)
    }
  }, [])

  return (
    <div className="carousel-container mt-12" key={listKey}>
      <button className="nav-btn prev-btn" ref={prevBtnRef} aria-label="Previous products">
        &larr;
      </button>
      <button className="nav-btn next-btn" ref={nextBtnRef} aria-label="Next products">
        &rarr;
      </button>

      <div className="carousel-track" ref={trackRef}>
        {list.map((product) => (
          <Link key={product.slug} to={`/product/${product.slug}`} className="card" draggable="false">
            <img src={`/${product.image}`} alt={product.title} draggable="false" />
            <h3>{product.title}</h3>
            <p className="price">{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
