async function checkNews() {

let text = document.getElementById("newsInput").value;
let result = document.getElementById("result");

let apiKey = "5e9aa8b12a8a48c895b3c7c6ae628326"

let url = `https://newsapi.org/v2/everything?q=${text}&apiKey=${apiKey}`;

result.innerHTML = "Checking news...";


try {
let response = await fetch(url);
let data = await response.json();
let articleCount = data.articles ? data.articles.length : 0;
// calculate fake probability
let fakeProbability;


if (articleCount === 0) {
    fakeProbability = 90;

} else if (articleCount < 3) {
    fakeProbability = 60;

} else if (articleCount < 6) {
    fakeProbability = 30;
} else {
    fakeProbability = 10;
}
if (fakeProbability >= 50) {
result.innerHTML = `⚠️ Fake Probability: ${fakeProbability}%`;
result.style.color = "red";
} else {
result.innerHTML = `✅ Fake Probability: ${fakeProbability}%`;
result.style.color = "green";
}
let progressBar = document.getElementById("progressBar");

progressBar.style.width = fakeProbability + "%";
progressBar.innerHTML = fakeProbability + "%";

if (fakeProbability >= 50) {
progressBar.style.backgroundColor = "red";
} else {
progressBar.style.backgroundColor = "green";
}
} catch (error) {
result.innerHTML = "Error checking news.";
result.style.color = "orange";
}
}