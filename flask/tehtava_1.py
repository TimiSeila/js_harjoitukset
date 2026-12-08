from flask import Flask

app = Flask(__name__)
@app.route("/prime_number/<number>")
def is_prime(number):
    number_int = int(number)
    is_prime = True

    for i in range(2, number_int):
        if number_int % i == 0:
            is_prime = False

    return {
        "Number": number,
        "isPrime": is_prime
    }

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000)
