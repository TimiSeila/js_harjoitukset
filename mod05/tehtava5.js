const fetch_joke = async() => {
    const data = await fetch("https://api.chucknorris.io/jokes/random")
    const json_data = await data.json()
    console.log(json_data.value)
}

fetch_joke()
