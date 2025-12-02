document.addEventListener('DOMContentLoaded', () => {
	const tabs = document.querySelectorAll('.services__tab')
	const blocks = document.querySelectorAll('.services__Iam-block')

	tabs.forEach((tab, index) => {
		tab.addEventListener('click', () => {
			// Сброс активных классов
			tabs.forEach(t => t.classList.remove('active-tab'))
			blocks.forEach(b => b.classList.remove('active-block'))

			// Добавление активных классов выбранным
			tab.classList.add('active-tab')
			blocks[index].classList.add('active-block')
		})
	})
})


const faq = document.querySelectorAll('.faq__item')

faq.forEach(faq_item => {
	faq_item.addEventListener('click', () => {
		faq.forEach(el => {
			if (el != faq_item) {
				el.classList.remove('active')
			}
		})
		faq_item.classList.toggle('active')
	})
})

const burgerBtn = document.querySelector('.header__burger-open')
const burgerClose = document.querySelectorAll('.close-burger')
const burger = document.querySelector('.header__burger')
const navLinks = document.querySelectorAll('.headerBurger__nav-link')

burgerBtn.addEventListener('click', () => {
	burger.showModal()
	document.body.classList.add('scroll-block')
})

burgerClose.forEach(e => {
	e.addEventListener('click', () => {
		burger.close()
		document.body.classList.remove('scroll-block')
	})
})

navLinks.forEach(link => {
	link.addEventListener('click', () => {
		burger.close()
		document.body.classList.remove('scroll-block')
	})
})
document.addEventListener('DOMContentLoaded', function () {
	const audioContainers = document.querySelectorAll('.audio-container')

	audioContainers.forEach(container => {
		const audio = container.querySelector('audio')
		const icon = container.querySelector('img')

		container.addEventListener('click', () => {
			// Останавливаем другие аудиофайлы
			audioContainers.forEach(c => {
				const otherAudio = c.querySelector('audio')
				const otherIcon = c.querySelector('img')

				if (otherAudio !== audio) {
					otherAudio.pause()
					otherAudio.currentTime = 0
					c.classList.add('unactive-audio')
					otherIcon.src = 'assets/images/Polygon1.svg'
				}
			})

			// Переключение текущего аудио
			if (audio.paused) {
				audio.play()
				icon.src = 'assets/images/pause.png'
				container.classList.remove('unactive-audio')
			} else {
				audio.pause()
				icon.src = 'assets/images/Polygon1.svg'
				container.classList.add('unactive-audio')
			}
		})

		// Возврат иконки и класса при завершении воспроизведения
		audio.addEventListener('ended', () => {
			icon.src = 'assets/images/Polygon1.svg'
			container.classList.add('unactive-audio')
		})
	})
})
