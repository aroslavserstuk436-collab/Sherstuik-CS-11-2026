const source = document.getElementById("source-text");
const result = document.getElementById("result-text");
const button = document.getElementById("go");

button.onclick = function () {
  result.textContent = "";

  for (const char of source.value) {
    let item;

    if (/[a-zA-Z]/.test(char)) {
      const prefix = /[a-z]/.test(char) ? "small_" : "";
      item = new Image();
      item.src = "images/" + prefix + char + ".png";
      item.alt = char;
      item.style.top = (Math.random() - 0.5) * 0.35 + "em";
    } else if (char === "\n") {
      item = document.createElement("br");
    } else {
      item = document.createElement("span");
      item.textContent = char;
    }

    item.style.animationDelay = result.childElementCount * 35 + "ms";
    result.appendChild(item);
  }
};
