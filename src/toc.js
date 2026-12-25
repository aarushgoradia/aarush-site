// section list beside a long piece: the line fills as you read, and the
// section you're in is highlighted. markup comes from toc() in scripts/writing.mjs.
export function startToc() {
  const nav = document.querySelector('.toc')
  if (!nav) return
  const links = [...nav.querySelectorAll('a')]
  const line = nav.querySelector('.toc-line')
  let stops = [] // scroll position where each section starts, ending with the bottom of the page
  let dots = [] // where each section's dot sits on the line

  function measure() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
    stops = links.map((a, i) => {
      if (i === 0) return 0
      const top = document.getElementById(a.hash.slice(1)).getBoundingClientRect().top + scrollY
      return Math.min(max, Math.max(0, top - innerHeight * 0.3))
    })
    stops.push(max)
    dots = links.map((a) => a.offsetTop - links[0].offsetTop)
    line.style.height = `${dots.at(-1)}px`
    update()
  }

  function update() {
    let i = links.length - 1
    while (i > 0 && scrollY < stops[i] - 1) i--
    const through = Math.min(1, Math.max(0, (scrollY - stops[i]) / (stops[i + 1] - stops[i] || 1)))
    const next = dots[i + 1] ?? dots[i]
    line.style.setProperty('--read', `${dots[i] + (next - dots[i]) * through}px`)
    links.forEach((a, n) => {
      a.classList.toggle('read', n <= i)
      if (n === i) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
  }

  addEventListener('scroll', update, { passive: true })
  // covers window resizes, late fonts, and the labels opening on hover
  const ro = new ResizeObserver(measure)
  ro.observe(document.body)
  ro.observe(nav)
  addEventListener('resize', measure)
  measure()
}
