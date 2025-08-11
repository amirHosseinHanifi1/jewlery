var body = document.querySelector('body');
var nav_header_ul = document.querySelector('.nav-header > ul')
var nav_header_ul_li_a = document.querySelector('nav-header ul li a')
var main_page_icon = document.querySelector('.main-page-icon')
var main_page_text_1 = document.querySelector('.main-page-text-1')
var main_page_text_2 = document.querySelector('.main-page-text-2')
var main_page_text_1_temp = document.querySelector('main-page-text-1 .temp')
var main_page_show_1 = document.querySelector('.main-page-show-1')
var main_page_show_2 = document.querySelector('.main-page-show-2')

window.addEventListener('resize', () => {
    if (body.clientWidth >= 1080) {

        nav_header_ul.setAttribute('style', 'grid-template-columns: unset;')
        nav_header_ul.setAttribute('style', 'grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;')

        main_page_text_1.setAttribute('style', 'display: unset; justify-content: unset; flex-direction: unset;')
        main_page_text_1.setAttribute('style', 'display: flex; flex-direction: row; justify-content: center')
    } else if (body.clientWidth < 1080 && body.clientWidth >= 720) {

        nav_header_ul.setAttribute('style', 'grid-template-columns: unset;')
        nav_header_ul.setAttribute('style', 'grid-template-columns: 1fr 1fr 1fr;')

        main_page_text_1.setAttribute('style', 'display: unset; justify-content: unset; flex-direction: unset;')
        main_page_text_1.setAttribute('style', 'display: flex; flex-direction: row; justify-content: center')
    } else if (body.clientWidth < 720 && body.clientWidth >= 480) {
        
        nav_header_ul.setAttribute('style', 'grid-template-columns: unset;')
        nav_header_ul.setAttribute('style', 'grid-template-columns: 1fr 1fr;')

        main_page_text_1.setAttribute('style', 'display: unset; justify-content: unset; flex-direction: unset;')
        main_page_text_1.setAttribute('style', 'display: flex; flex-direction: column;')
    } else {
        
        nav_header_ul.setAttribute('style', 'grid-template-columns: unset;')
        nav_header_ul.setAttribute('style', 'grid-template-columns: 1fr;')

        main_page_text_1.setAttribute('style', 'display: unset; justify-content: unset; flex-direction: unset;')
        main_page_text_1.setAttribute('style', 'display: flex; flex-direction: column;')
    }

    console.log()
})

window.addEventListener('load', () => {
    document.querySelector('.nav-header').classList.add('show')
    document.querySelector('.main-page-details').classList.add('show')
})