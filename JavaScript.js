/* PAGE TRANSITION */

document.querySelectorAll("a").forEach(link => {

link.addEventListener("click", function(e){

let url = this.getAttribute("href")

if(url.startsWith("#")) return

e.preventDefault()

document.body.classList.add("fade-out")

setTimeout(function(){

window.location = url

},500)

})

})