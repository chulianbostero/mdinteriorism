const RESPONSIVE_WIDTH = 1024

gsap.registerPlugin(ScrollTrigger)

let headerWhiteBg = false
let isHeaderCollapsed = window.innerWidth < RESPONSIVE_WIDTH
const collapseHeaderItems = document.getElementById("collapsed-items")
const collapseBtn = document.getElementById("collapse-btn")

// Eliminado el contenido del modal para simplificar


const dropdowns = document.querySelectorAll('.dropdown')
dropdowns.forEach(dropdown => new Dropdown(`#${dropdown.id}`))


gsap.to("#hero-image", {
    scale: 1,
    duration: 5
})


const expandingBg = document.getElementById("expanding-header-bg")

gsap.to(expandingBg, {

    height: "100%",
    duration: 3,
    scrollTrigger: {
        trigger: "#hero-section",
        // pin: true, 
        start: "50px 10px", // when the top of the trigger hits the top of the viewport
        end: "80px 50px",
        scrub: 1,
        // markers: true
    }

})

ScrollTrigger.create({
    trigger: "#hero-section",
    start: "50px 10px", // when the top of the trigger hits the top of the viewport
    end: "60px 40px",
    scrub: 1,
    // markers: true,
    onEnter: () => {
        const headerLinks = document.querySelectorAll(".header-links")

        headerLinks.forEach(e => {
            e.classList.add("header-white-bg")
        })
        if (isHeaderCollapsed){
            collapseBtn.classList.add("primary-text-color")
        }
        headerWhiteBg = true
    },
    onEnterBack: () => {
        const headerLinks = document.querySelectorAll(".header-links")

        headerLinks.forEach(e => {
            e.classList.remove("header-white-bg")
        })
        collapseBtn.classList.remove("primary-text-color")
        collapseBtn.classList.add("tw-text-white")
        headerWhiteBg = false
    }
})


const reviewContainer = document.querySelector(".review-container")
const reviewSlideShow = new SlideShow(reviewContainer, true, 10000)


function onHeaderClickOutside(e) {

    if (!collapseHeaderItems.contains(e.target)) {
        toggleHeader()
    }

}


function toggleHeader() {
    console.log("Colappse", isHeaderCollapsed)
    if (isHeaderCollapsed) {
        // collapseHeaderItems.classList.remove("max-md:tw-opacity-0")
        collapseHeaderItems.classList.add("!tw-opacity-100")
        collapseHeaderItems.style.width = "60vw"
        collapseBtn.classList.remove("bi-list", "primary-text-color")
        collapseBtn.classList.add("bi-x", "tw-text-white")
        isHeaderCollapsed = false

        setTimeout(() => window.addEventListener("click", onHeaderClickOutside), 1)

    } else {
        collapseHeaderItems.classList.remove("!tw-opacity-100")
        collapseHeaderItems.style.width = "0vw"
        collapseBtn.classList.remove("bi-x", "tw-text-white")
        collapseBtn.classList.add("bi-list", headerWhiteBg ? "primary-text-color" : null)
        isHeaderCollapsed = true
        window.removeEventListener("click", onHeaderClickOutside)

    }
}

function responsive() {
    if (window.innerWidth > RESPONSIVE_WIDTH) {
        collapseHeaderItems.style.width = ""
        
    }else{
        isHeaderCollapsed = true
        collapseBtn.classList.add("bi-list", headerWhiteBg ? "primary-text-color" : null)
    }
}

window.addEventListener("resize", responsive)

// Close mobile menu when navigation links are clicked
document.querySelectorAll('.header-links[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        if (!isHeaderCollapsed && window.innerWidth < RESPONSIVE_WIDTH) {
            toggleHeader()
        }
    })
})

// --- Hero video modal logic ---
const verVideoBtn = document.getElementById('ver-video-btn')
const heroVideoModal = document.getElementById('heroVideoModal')
const heroVideo = document.getElementById('heroVideo')
const closeVideoBtn = document.getElementById('closeVideoBtn')

function openHeroVideoModal() {
    if (!heroVideoModal) return
    heroVideoModal.classList.remove('tw-hidden')
    document.body.style.overflow = 'hidden' // Prevent background scrolling
    if (heroVideo) {
        try { 
            heroVideo.currentTime = 0 
        } catch (e) {}
        // Don't auto-play, let user decide when to play
    }
}

function closeHeroVideoModal() {
    if (!heroVideoModal) return
    if (heroVideo) {
        heroVideo.pause()
        heroVideo.currentTime = 0 // Reset video to beginning
    }
    heroVideoModal.classList.add('tw-hidden')
    document.body.style.overflow = '' // Restore background scrolling
}

// Open modal when clicking "Ver video" button
if (verVideoBtn) {
    verVideoBtn.addEventListener('click', (e) => {
        e.preventDefault()
        openHeroVideoModal()
    })
}

// Close modal when clicking the close button
if (closeVideoBtn) {
    closeVideoBtn.addEventListener('click', (e) => {
        e.preventDefault()
        closeHeroVideoModal()
    })
}

// Close modal when clicking outside the video content
if (heroVideoModal) {
    heroVideoModal.addEventListener('click', (e) => {
        if (e.target === heroVideoModal) {
            closeHeroVideoModal()
        }
    })
}

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && heroVideoModal && !heroVideoModal.classList.contains('tw-hidden')) {
        closeHeroVideoModal()
    }
})
