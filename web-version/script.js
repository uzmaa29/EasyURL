const urlDatabase = {};

// simple hash
function generateHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(16).substring(0, 6);
}

function shortenUrl() {
  const input = document.getElementById("urlInput").value;
  const resultDiv = document.getElementById("result");

  if (input === "") {
    resultDiv.innerText = "Please enter a URL";
    return;
  }

  const shortCode = generateHash(input);
  urlDatabase[shortCode] = { url: input, visits: 0 };

  resultDiv.innerHTML =
    "Short Code: <b>" + shortCode + "</b>";
}

function visitUrl() {
  const code = document.getElementById("codeInput").value;
  const output = document.getElementById("redirectResult");

  if (!urlDatabase[code]) {
    output.innerText = "Short code not found";
    return;
  }

  urlDatabase[code].visits++;

  output.innerHTML =
    "<a href='" + urlDatabase[code].url + "' target='_blank'>Open Link</a>";
}

function showAnalytics() {
  const analyticsDiv = document.getElementById("analytics");
  analyticsDiv.innerHTML = "";

  for (let code in urlDatabase) {
    analyticsDiv.innerHTML += `
      <div class="analytics-item">
        <p><b>Code:</b> ${code}</p>
        <p class="url"><b>URL:</b> ${urlDatabase[code].url}</p>
        <p><b>Visits:</b> ${urlDatabase[code].visits}</p>
      </div>
    `;
  }
}