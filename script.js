let exclusiveGame = [{
    title: "Rockstar's Red Dead Redemption II",
    price: "₹1799",
    image: "./image/rdr2.jpg",
},
{

    title: "Marvel's SpiderMan 2",
    price: "₹2499",
    image: "./image/sm.png",
},
{
    title: "Rockstar's GTA V",
    price: "₹1249",
    image: "./image/gta5.jpg",
},
{
    title: "Sony's The Last Of Us Part I",
    price: "₹1799",
    image: "./image/tlou.jpg",
}]

var cards = [{
    title: "Black OPS 7",
    price: "₹4999",
    image: "./image/bo7.jpg",
    link:"https://store.steampowered.com/app/3606480/Call_of_Duty_Black_Ops_7/"
},
{
    title: "Cyberpunk 2077",
    price: "₹2999",
    image: "./image/cb.png",
    link:"https://store.steampowered.com/app/1091500/Cyberpunk_2077/"
},
{
    title: "Call of duty: Modern Warfare III",
    price: "₹5599",
    image: "./image/mw3.png",
    link:"https://store.steampowered.com/app/3595270/Call_of_Duty_Modern_Warfare_III/"
},
{
    title: "Detriot Become Human",
    price: "₹399",
    image: "./image/dm.jpg",
    link:"https://store.steampowered.com/app/1222140/Detroit_Become_Human/"
},
{
    title: "FC25",
    price: "₹999",
    image: "./image/fc.avif",
    link:"https://store.steampowered.com/app/2669320/EA_SPORTS_FC_25/"
},
{
    title: "Elden Ring",
    price: "₹3599",
    image: "./image/er.jpg",
    link:"https://store.steampowered.com/app/1245620/ELDEN_RING/"
},
{
    title: "Call of duty: Modern Warfare",
    price: "₹5399",
    image: "./image/mw.jpg",
    link:"https://store.steampowered.com/app/2000950/Call_of_Duty_Modern_Warfare/"
},
{
    title: "Forza Horizon 5",
    price: "₹3499",
    image: "./image/fh.jpg",
    link:"https://store.steampowered.com/app/1551360/Forza_Horizon_5/"
},
{
    title: "Ghost of Tsushima",
    price: "₹3999",
    image: "./image/got.png",
    link:"https://store.steampowered.com/app/2215430/Ghost_of_Tsushima_DIRECTORS_CUT/"
},
{
    title: "Call of duty: Modern Warfare II",
    price: "₹4999",
    image: "./image/II.jpg",
    link:"https://store.steampowered.com/app/1938090/Call_of_Duty_Modern_Warfare_II/"
},
{
    title: "Uncharted 4: A Thief's End",
    price: "₹3299",
    image: "./image/unc.jpg",
    link:"https://store.steampowered.com/app/1659420/UNCHARTED_Legacy_of_Thieves_Collection/"
},
{
    title: "WWE 2K25",
    price: "₹2026",
    image: "./image/wwe.webp",
    link:"https://store.steampowered.com/app/2878960/WWE_2K25/"
}
]
document.addEventListener("DOMContentLoaded", () => {
    let currentIndex = 0
    var heroImg = document.getElementById("hero-img")
    var herotitle = document.getElementById("info-title")
    function HeroShow(index) {
        heroImg.style.opacity = 0;
        setTimeout(() => {
            heroImg.src = exclusiveGame[index].image
            herotitle.textContent = exclusiveGame[index].title
            heroImg.style.opacity = 1
        }, 300)
    }
    HeroShow(currentIndex)
    setInterval(() => {
        currentIndex = (currentIndex + 1) % exclusiveGame.length
        HeroShow(currentIndex)
    }, 4000)
})
function RenderCard() {
    var container = document.querySelector(".actual-content")
    container.innerHTML = "";
    cards.forEach(card => {
        container.innerHTML += `
        <a href="${card.link}"target="_blank"class="game-link">
            <div class="game-card">
                <img src="${card.image}" class="src-image">
                <div class="game-details">
                    <h5 class="gname">${card.title}</h5>
                    <h6 class="gprice">${card.price}</h6>
                </div>
            </div>
        </a>`
    })
}
RenderCard()
var hamoption = document.querySelector(".ham")
var side = document.querySelector(".sidebar")
hamoption.addEventListener("click", (e) => {
    e.stopPropagation();
    side.style.display = "block"
})
var top = document.querySelector(".top")
top.addEventListener("click", (e) => {
    e.stopPropagation();
    side.style.display = "none"
})
var btn = document.querySelector(".lbtn").addEventListener("click", function () {
    window.location.href = "./login.html"
})
 var brand = document.querySelector(".brand").addEventListener("click", function () {
        window.location.href = "./index.html"
    })
