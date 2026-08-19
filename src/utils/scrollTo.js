export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (el) {
    const offset = 72 // navbar height
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
