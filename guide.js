const guide = document.querySelector('.guide')
const controls = guide.querySelector('.controls')
const [previous, next] = controls.querySelectorAll('button')
const dots = controls.querySelector('.steps')
const finish = guide.querySelector('.finish')
const progress = guide.querySelector('#progress')
let current = 0
let slides = []
let device

function show(index) {
  if (!slides[index]) return
  current = index
  slides.forEach((slide, i) => {
    slide.hidden = i !== current
    if (i === current) dots.children[i].setAttribute('aria-current', 'step')
    else dots.children[i].removeAttribute('aria-current')
  })
  progress.textContent = device.textContent + ' · ' + (index + 1) + ' of ' + slides.length
  previous.disabled = index === 0
  next.disabled = index === slides.length - 1
  finish.hidden = !next.disabled
}

function selectDevice() {
  const section = [...guide.querySelectorAll('section')].find(item => '#' + item.id === location.hash)
  if (!section) {
    device?.focus({ preventScroll: true })
    return
  }
  device = document.querySelector('.devices a[href="#' + section.id + '"]')
  slides = [...section.querySelectorAll('article')]
  dots.replaceChildren()
  slides.forEach((slide, i) => {
    const dot = document.createElement('button')
    dot.title = (i + 1) + '. ' + slide.querySelector('h2').textContent
    dot.setAttribute('aria-label', dot.title)
    dot.onclick = () => show(i)
    dots.append(dot)
  })
  controls.hidden = false
  show(0)
  dots.firstChild.focus({ preventScroll: true })
}

previous.onclick = () => show(current - 1)
next.onclick = () => show(current + 1)
guide.onkeydown = event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  show(current + (event.key === 'ArrowRight' ? 1 : -1))
  dots.children[current].focus()
}
window.addEventListener('hashchange', selectDevice)
selectDevice()
