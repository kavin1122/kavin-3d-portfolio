// Brief opening animation. The page stays accessible if JavaScript is unavailable.
(() => {
  const splash = document.getElementById('splash')
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) {
    splash.remove()
    return
  }
  const root = document.documentElement
  const controls = new AbortController()
  const signal = controls.signal
  const start = performance.now()
  const maxWait = setTimeout(finish, 2700)
  function finish() {
    if (signal.aborted) return
    controls.abort()
    clearTimeout(maxWait)
    splash.classList.add('complete')
    setTimeout(() => {
      splash.remove()
      root.classList.remove('opening')
    }, 370)
  }
  root.classList.add('opening')
  splash.hidden = false
  // Keep a tap, scroll or keyboard interaction from being held up by the intro.
  for (const name of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'pagehide']) {
    window.addEventListener(name, finish, { passive: true, signal })
  }
  function ready() {
    const hero = document.querySelector('.portrait')
    Promise.allSettled([document.fonts?.ready, hero?.decode?.()]).then(() => {
      if (!signal.aborted) setTimeout(finish, Math.max(0, 1350 - (performance.now() - start)))
    })
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true, signal })
  } else ready()
})()
