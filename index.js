const input=document.getElementById("input")
const btn=document.getElementById("btn")
const dis=document.getElementById("dis")

btn.addEventListener("click",()=>{
	if(input.value==="") return
	const div=document.createElement("div")
	div.classList.add("dis")

	const check=document.createElement("input")
	check.type="checkbox"
	check.classList.add("check")
	

	const para=document.createElement("p")
	para.textContent=input.value
	para.classList.add("para")

	const bn=document.createElement("button")
	bn.textContent="Remove"
	bn.classList.add("bn")

	div.append(check,para,bn)
	dis.appendChild(div)
    
	check.addEventListener("click",()=>{
		para.style.textDecoration="line-through"
	})
	bn.addEventListener("click",()=>{
		div.remove()
	})
	input.value=""
})