const form = document.getElementById("query_form")
const results = document.getElementById("results")

form.addEventListener("submit", async(e) => {
    e.preventDefault()
    const query = document.getElementById("query").value
    const data = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
    const json_data = await data.json()

    results.innerHTML = ""

    for(const entry of json_data){
        //Header
        const header = document.createElement("h2")
        header.innerText = entry.show.name

        //Link
        const link = document.createElement("a")
        link.target = "_blank"
        link.innerText = "Read more"
        link.href = entry.show.url

        //Image
        const image = document.createElement("img")
        image.src = entry.show.image?.medium ? entry.show.image.medium : "https://placehold.co/210x295?text=Not%20Found"
        image.alt = "Cover image"

        const article = document.createElement("article")
        article.appendChild(header)
        article.appendChild(image)
        article.appendChild(link)

        results.appendChild(article)
    }
})
