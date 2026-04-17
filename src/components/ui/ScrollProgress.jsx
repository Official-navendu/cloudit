import { useEffect, useState } from 'react'

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const current = (window.scrollY / total) * 100
      setProgress(current)
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <div className="fixed left-0 top-0 z-[60] h-1 bg-primary transition-all duration-150" style={{ width: `${progress}%` }} />
}

export default ScrollProgress
