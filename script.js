const form = document.getElementById("form");
const wordInput = document.getElementById("word");
const output = document.getElementById("output");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const word = wordInput.value;

    if (word === "") {
        output.innerHTML = "Enter a word";
        return;
    }

    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
        .then(res => res.json())
        .then(data => {
            if (data.title) {
                output.innerHTML = "Word not found";
                return;
            }

            const definition = data[0].meanings[0].definitions[0].definition;
            const phonetic = data[0].phonetic || "Not available";

            output.innerHTML = `
                <p><strong>Word:</strong> ${word}</p>
                <p><strong>Pronunciation:</strong> ${phonetic}</p>
                <p><strong>Definition:</strong> ${definition}</p>
            `;
        })
        .catch(() => {
            output.innerHTML = "Error fetching data";
        });
});