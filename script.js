async function searchCoffee() {

    const input = document.getElementById("searchBox").value;

    const response = await fetch(
        `http://localhost:3000/search?name=${input}`
    );

    const data = await response.json();

    const resultDiv = document.getElementById("result");

    if (data.ingredients.length === 0) {
        resultDiv.innerHTML = "No ingredients found.";
        return;
    }

    let html = "<h3>Ingredients:</h3><ul>";

    data.ingredients.forEach(item => {
    const inputElement = document.getElementById("searchBox");
    const resultDiv = document.getElementById("result");
    const input = inputElement.value.trim();

    // ✅ Validation
    if (!input) {
        resultDiv.innerHTML = "Please enter a coffee name.";
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/search?name=${encodeURIComponent(input)}`
        );

        // ✅ Handle HTTP errors
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // ✅ Handle empty or invalid response
        if (!data.ingredients || data.ingredients.length === 0) {
            resultDiv.innerHTML = "No ingredients found.";
            return;
        }

        let html = "<h3>Ingredients:</h3><ul>";

        data.ingredients.forEach(item => {
            html += `<li>${item}</li>`;
        });

        html += "</ul>";

        resultDiv.innerHTML = html;

    } catch (error) {
        console.error("Fetch error:", error);
        resultDiv.innerHTML = "Something went wrong. Please try again later.";
    }
},ngredients.forEach(item => {
        html += `<li>${item}</li>`;
    }));

    html += "</ul>";

    resultDiv.innerHTML = html;
}