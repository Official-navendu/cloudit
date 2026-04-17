import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCounterAnimation(end, triggerRef) {
  const valueRef = useRef(null)

  useEffect(() => {
    if (!valueRef.current || !triggerRef?.current) return

    const counter = { value: 0 }
    const tween = gsap.to(counter, {
      value: end,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top 80%',
      },
      onUpdate: () => {
        if (valueRef.current) {
          valueRef.current.textContent = Math.floor(counter.value).toString()
        }
      },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [end, triggerRef])

  return valueRef
}
