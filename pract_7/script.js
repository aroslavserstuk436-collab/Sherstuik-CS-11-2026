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

function byHeight(base, height) {
  return area((positive(base) * positive(height)) / 2);
}

function digits(text) {
  if (!/^\d+$/.test(text)) throw new Error("Введіть ціле невід’ємне число.");
  return text.replace(/^0+(?=\d)/, "");
}

function letters(text) {
  return Array.from(text.toLocaleLowerCase("uk").normalize()).sort().join("");
}

const tasks = [
  {
    title: "Площа за трьома сторонами",
    labels: ["Сторона a", "Сторона b", "Сторона c"],
    calculate(a, b, c) {
      [a, b, c] = [a, b, c].map(positive);
      triangle(a, b, c);
      const p = (a + b + c) / 2;
      return area(Math.sqrt(p * (p - a) * (p - b) * (p - c)));
    }
  },
  {
    title: "Площа за двома сторонами й кутом",
    labels: ["Сторона a", "Сторона b", "Кут між ними (°)"],
    calculate(a, b, angle) {
      angle = positive(angle);
      if (angle >= 180) throw new Error("Кут має бути меншим за 180°.");
      return area(
        (positive(a) * positive(b) * Math.sin((angle * Math.PI) / 180)) / 2
      );
    }
  },
  {
    title: "Площа за основою і висотою",
    labels: ["Основа", "Висота"],
    calculate: byHeight
  },
  {
    title: "Площа за стороною і висотою",
    labels: ["Сторона", "Висота до сторони"],
    calculate: byHeight
  },
  {
    title: "Площа через описане коло",
    labels: ["Сторона a", "Сторона b", "Сторона c", "Радіус R"],
    calculate(a, b, c, radius) {
      [a, b, c, radius] = [a, b, c, radius].map(positive);
      triangle(a, b, c);
      return area((a * b * c) / (4 * radius));
    }
  },
  {
    title: "Паліндром",
    labels: ["Число"],
    calculate(text) {
      const n = digits(text);
      return n === Array.from(n).reverse().join("")
        ? "Паліндром"
        : "Не паліндром";
    }
  },
  {
    title: "Анаграма",
    labels: ["Перше слово", "Друге слово"],
    calculate(a, b) {
      if ([a, b].some((word) => !word || /\s/.test(word)))
        throw new Error("Введіть по одному слову.");
      return letters(a) === letters(b) ? "анаграма" : "не анаграма";
    }
  },
  {
    title: "Число Фібоначчі за номером",
    labels: ["Порядковий номер (від 1)"],
    calculate(text) {
      const n = Number(digits(text));
      if (n < 1 || n > 100000)
        throw new Error("Введіть номер від 1 до 100000.");
      let a = 1n,
        b = 1n;
      for (let i = 1; i < n; i++) [a, b] = [b, a + b];
      return a.toString();
    }
  },
  {
    title: "Належність до послідовності Фібоначчі",
    labels: ["Число"],
    calculate(text) {
      const n = BigInt(digits(text));
      let a = 1n,
        b = 1n;
      while (a < n) [a, b] = [b, a + b];
      return a === n ? "Належить послідовності" : "Не належить послідовності";
    }
  }
];

tasks.forEach((task, index) => {
  const form = document.createElement("form");
  const heading = document.createElement("h2");
  heading.textContent = index + 1 + ". " + task.title;
  form.append(heading);
  const inputs = task.labels.map((name) => {
    const label = document.createElement("label");
    label.textContent = name;
    const input = document.createElement("input");
    input.required = true;
    if (index !== 6) input.inputMode = "decimal";
    label.append(input);
    form.append(label);
    return input;
  });
  const button = document.createElement("button");
  button.textContent =
    index === 5 || index === 6 || index === 8 ? "Перевірити" : "Обчислити";
  const output = document.createElement("output");
  form.append(button, output);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      output.value = task.calculate(
        ...inputs.map((input) => input.value.trim())
      );
    } catch (error) {
      output.value = error.message;
    }
  });
  document.querySelector("#tasks").append(form);
});
