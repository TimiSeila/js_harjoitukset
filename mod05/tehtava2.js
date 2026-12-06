const form = document.getElementById("query_form")

form.addEventListener("submit", async(e) => {
    e.preventDefault()
    const query = document.getElementById("query").value
    const data = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
    const json_data = await data.json()
    console.log(json_data)
})
