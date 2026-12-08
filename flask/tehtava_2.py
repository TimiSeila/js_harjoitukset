from flask import Flask
import json

app = Flask(__name__)
@app.route("/translate/<word>")
def translate(word):
    lower_word = word.lower()
    with open("dictionary.json", "r") as file:
        data = json.load(file)
        if lower_word in data:
            return {
                "English": lower_word,
                "Finnish": data[lower_word]
            }
        else:
            return {"error": "Word not found"}, 404

@app.route("/words")
def words():
    words = []
    with open("dictionary.json", "r") as file:
        data = json.load(file)
        for key in data.keys():
            words.append(key)

    return {"words": words}


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000)
