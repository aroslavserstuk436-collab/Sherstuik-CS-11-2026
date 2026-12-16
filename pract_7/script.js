function triangle(a, b, c) {
  const [x, y, z] = [a, b, c].sort((left, right) => left - right);
  if (x <= z - y) throw new Error("Трикутник із такими сторонами не існує.");
}

function positive(value) {
  const n = Number(value.replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) throw new Error("Введіть додатні числа.");
  return n;
}

function area(value) {
  if (!Number.isFinite(value)) throw new Error("Завеликі значення сторін.");
  return (
    "Площа = " +
    Number(value.toPrecision(10)).toLocaleString("uk-UA", {
      maximumSignificantDigits: 10
    })
  );
}

function digits(text) {
  text = text.trim();
  if (!/^\d+$/.test(text)) throw new Error("Введіть ціле невід’ємне число.");
  return text.replace(/^0+(?=\d)/, "");
}

function letters(text) {
  return Array.from(text.toLocaleLowerCase("uk").normalize()).sort().join("");
}

const calculators = {
  sides({ a, b, c }) {
    [a, b, c] = [a, b, c].map(positive);
    triangle(a, b, c);
    const p = (a + b + c) / 2;
    return area(Math.sqrt(p * (p - a) * (p - b) * (p - c)));
  },

  angle({ a, b, angle }) {
    const degrees = positive(angle);
    if (degrees >= 180) throw new Error("Кут має бути меншим за 180°.");
    const radians = (degrees * Math.PI) / 180;
    return area((positive(a) * positive(b) * Math.sin(radians)) / 2);
  },

  height({ base, height }) {
    return area((positive(base) * positive(height)) / 2);
  },

  circle({ a, b, c, radius }) {
    [a, b, c] = [a, b, c].map(positive);
    triangle(a, b, c);
    return area((a * b * c) / (4 * positive(radius)));
  },

  palindrome({ number }) {
    const n = digits(number);
    const reversed = Array.from(n).reverse().join("");
    return n === reversed ? "Паліндром" : "Не паліндром";
  },

  anagram({ first, second }) {
    first = first.trim();
    second = second.trim();
    if (!first || !second || /\s/.test(first) || /\s/.test(second)) {
      throw new Error("Введіть по одному слову.");
    }
    return letters(first) === letters(second) ? "анаграма" : "не анаграма";
  },

  fibonacci({ position }) {
    const n = Number(digits(position));
    if (n < 1 || n > 100000) throw new Error("Введіть номер від 1 до 100000.");
    let a = 1n;
    let b = 1n;
    for (let i = 1; i < n; i++) [a, b] = [b, a + b];
    return a.toString();
  },

  inFibonacci({ number }) {
    const n = BigInt(digits(number));
    let a = 1n;
    let b = 1n;
    while (a < n) [a, b] = [b, a + b];
    return a === n ? "Належить послідовності" : "Не належить послідовності";
  }
};

for (const form of document.querySelectorAll("[data-calculator]")) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const output = form.querySelector("output");
    const calculate = calculators[form.dataset.calculator];
    try {
      const values = Object.fromEntries(new FormData(form));
      output.value = calculate(values);
    } catch (error) {
      output.value = error.message;
    }
  });
}
