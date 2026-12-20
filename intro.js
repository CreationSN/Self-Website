// --- LOADING SCREEN LOGIC WITH TYPEWRITER ---
window.addEventListener("load", () => {
	const loadingScreen = document.getElementById("loading-screen");
	const loadingText = document.getElementById("loading-text");

	const greetings = ["Hello", "Moi", "नमस्ते"];
	let currentIndex = 0;
	let charIndex = 0;
	let isPaused = false;

	function typeWriter() {
		const currentWord = greetings[currentIndex];

		if (isPaused) {
			setTimeout(typeWriter, 1000);
			isPaused = false;
			return;
		}

		if (charIndex <= currentWord.length) {
			// Typing
			loadingText.textContent = currentWord.substring(0, charIndex);
			charIndex++;

			if (charIndex > currentWord.length) {
				// Word complete
				if (currentIndex === greetings.length - 1) {
					// Last word - fade out after pause
					setTimeout(() => {
						loadingText.classList.add("fade-out");
						loadingScreen.classList.add("fade-out");

						setTimeout(() => {
							document.body.classList.remove("loading");
							document.body.classList.add("loading-complete");
							if (loadingScreen) {
								loadingScreen.style.display = "none";
								loadingScreen.removeAttribute("aria-hidden");
							}
						}, 600);
					}, 1200);
					return;
				} else {
					// Not last word - add space and move to next
					loadingText.textContent += " ";
					isPaused = true;
					currentIndex++;
					charIndex = 0;
				}
			}
			setTimeout(typeWriter, 120);
		}
	}

	// Start typewriter effect
	loadingText.textContent = "";
	typeWriter();
});


const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const finish=()=>{
  document.body.classList.remove('loading')
  document.body.classList.add('loading-complete')
  document.querySelector('#loading-screen').style.display='none'
}
let switching=false
try {
 switching=sessionStorage.getItem('switchLang')==='1'
 sessionStorage.removeItem('switchLang')
 document.querySelector('select').addEventListener('change',()=>{
   try { sessionStorage.setItem('switchLang','1') } catch {}
 })
} catch { /* Storage may be disabled. */ }
if(reduced || switching)finish()
else setTimeout(finish,8500)
document.querySelector('#loading-screen').onclick=finish
addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')finish()})
if(!reduced && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('arrive');io.unobserve(e.target)}
 }))
 document.querySelectorAll('article,#research,#bio>div,#story,#process li,#soft li,footer,#jobs details').forEach(el=>io.observe(el))
}
