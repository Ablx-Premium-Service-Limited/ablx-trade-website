export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  const setup = () => {
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
  }

  if (document.readyState === 'complete') setup()
  else window.addEventListener('load', setup)
})
