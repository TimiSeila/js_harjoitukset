from flask import Flask, request
import json

app = Flask(__name__)
@app.route("/add")
def add():
    args = request.args
    finnish_word = args.get("fi")
    english_word = args.get("en")

    with open("dictionary.json", "r") as file:
        data = json.load(file)

    data[english_word] = finnish_word

    with open("dictionary.json", "w") as file:
        json.dump(data, file, indent=4)

    return "Word added"

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000)
