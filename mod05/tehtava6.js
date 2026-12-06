const form = document.getElementById("query_form")

form.addEventListener("submit", async(e) => {
    e.preventDefault()
    const query = document.getElementById("query").value
    const data = await fetch(`https://api.chucknorris.io/jokes/search?query=${query}`)
    const json_data = await data.json()

    for (const entry of json_data.result){
        const p = document.createElement("p")
        p.innerText = entry.value
        document.body.appendChild(p)
        console.log(entry.value)
    }

})
