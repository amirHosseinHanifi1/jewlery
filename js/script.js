var body = document.querySelector('body');
var nav_header = document.querySelector('.nav-header > ul');
var main_page_icon = document.querySelector('.main-page-icon')

window.addEventListener('resize', () => {
    nav_header.classList.remove('grid-cols-6', 'grid-cols3', 'grid-cols2', 'grid-cols-1')

    if (body.clientWidth >= 1080) {
        nav_header.setAttribute('class', 'grid-cols-6')
    } else if (body.clientWidth < 1080 && body.clientWidth >= 720) {
        nav_header.setAttribute('class', 'grid-cols-3')
        console.log(body.clientWidth)
    } else if (body.clientWidth < 720 && body.clientWidth >= 480) {
        nav_header.setAttribute('class', 'grid-cols-2')
    } else {
        nav_header.setAttribute('class', 'grid-cols-1')
    }
})

window.addEventListener ('load', () => {
    document.querySelector ('.nav-header').classList.add ('show')
    document.querySelector ('.main-page-details').classList.add ('show')
})