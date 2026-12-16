import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import '../scss/style.scss'

const menu = document.querySelector('.sidebar')
const burger = document.querySelector('.header__burger')
const closeButton = document.querySelector('.sidebar__close')
const menuShade = document.querySelector('.page__overlay')

function closeMenu() {
  menu.classList.remove('sidebar--state--open')
  menuShade.hidden = true
  burger.setAttribute('aria-expanded', 'false')
}

burger.addEventListener('click', function () {
  menu.classList.add('sidebar--state--open')
  menuShade.hidden = false
  burger.setAttribute('aria-expanded', 'true')
  closeButton.focus()
})

closeButton.addEventListener('click', function () {
  closeMenu()
  burger.focus()
})

menuShade.addEventListener('click', closeMenu)

menu.querySelectorAll('.menu__link, .contacts a').forEach(function (link) {
  link.addEventListener('click', closeMenu)
})

document.addEventListener('keydown', function (event) {
  if (
    event.key === 'Escape' &&
    menu.classList.contains('sidebar--state--open') &&
    !document.querySelector('dialog[open]')
  ) {
    closeMenu()
    burger.focus()
  }
})

const description = document.querySelector('.about__text')
const readMore = document.querySelector('.about__toggle')
readMore.addEventListener('click', function () {
  const open = description.classList.toggle('about__text--state--expanded')
  readMore.setAttribute('aria-expanded', String(open))
  readMore.querySelector('.about__toggle-label').textContent = open
    ? 'Свернуть'
    : 'Читать далее'
})

const wideScreen = window.matchMedia('(min-width: 768px)')

function updateSliders() {
  document.querySelectorAll('.swiper').forEach(function (slider) {
    if (!wideScreen.matches && !slider.swiper) {
      new Swiper(slider, {
        modules: [Pagination],
        slidesPerView: 'auto',
        spaceBetween: 16,
        pagination: { el: '.swiper-pagination', clickable: true }
      })
    } else if (wideScreen.matches && slider.swiper) {
      slider.swiper.destroy()
    }
  })
}

updateSliders()
wideScreen.addEventListener('change', updateSliders)

document.querySelectorAll('.catalog').forEach(function (catalog) {
  const toggle = catalog.querySelector('.catalog__more')
  toggle.addEventListener('click', function () {
    const expanded = catalog.classList.toggle('catalog--state--expanded')
    toggle.textContent = expanded ? 'Скрыть' : 'Показать все'
    toggle.setAttribute('aria-expanded', String(expanded))
  })
})

const panel = document.querySelector('.panel')
const panelTitle = panel.querySelector('.panel__title')
const form = panel.querySelector('form')
const status = panel.querySelector('.panel__status')

document.querySelectorAll('[data-panel]').forEach(function (button) {
  button.addEventListener('click', function () {
    const isCall = button.dataset.panel === 'call'
    panelTitle.textContent = isCall ? 'Заказать звонок' : 'Обратная связь'
    form.reset()
    status.textContent = ''
    panel.querySelectorAll('.panel__details').forEach(function (field) {
      field.hidden = isCall
      field.disabled = isCall
    })
    panel.showModal()
  })
})

panel.querySelector('.panel__close').addEventListener('click', function () {
  panel.close()
})

form.addEventListener('submit', function (event) {
  event.preventDefault()
  status.textContent = 'Это учебная форма. Данные не отправлены.'
})
