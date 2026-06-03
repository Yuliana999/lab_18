// Завдання 4 - Класи Button і RoundedButton

class Button {
  constructor(text, border, color, background) {
    this.text = text;
    this.border = border;
    this.color = color;
    this.background = background;
  }

  render() {
    const btn = document.createElement("button");
    btn.textContent = this.text;

    btn.style.border = this.border;
    btn.style.color = this.color;
    btn.style.background = this.background;
    btn.style.padding = "10px 20px";
    btn.style.margin = "10px";
    btn.style.cursor = "pointer";
    btn.style.fontSize = "16px";

    btn.addEventListener("click", () => {
      console.log(
        `Кнопка ${this.text} натиснута. Колір кнопки - ${this.background}`
      );
    });

    document.body.appendChild(btn);
  }
}

class RoundedButton extends Button {
  constructor(text, border, color, background, borderRadius) {
    super(text, border, color, background);
    this.borderRadius = borderRadius;
  }

  render() {
    const btn = document.createElement("button");
    btn.textContent = this.text;

    btn.style.border = this.border;
    btn.style.color = this.color;
    btn.style.background = this.background;
    btn.style.borderRadius = this.borderRadius;
    btn.style.padding = "10px 20px";
    btn.style.margin = "10px";
    btn.style.cursor = "pointer";
    btn.style.fontSize = "16px";
    btn.style.transition = "box-shadow 0.2s ease";

    btn.addEventListener("click", () => {
      console.log(
        `Кнопка ${this.text} натиснута. Колір кнопки - ${this.background}`
      );
    });

    this.dropShadow(btn);

    document.body.appendChild(btn);
  }

  dropShadow(btn) {
    btn.addEventListener("mouseover", () => {
      btn.style.boxShadow = "4px 4px 10px rgba(0, 0, 0, 0.4)";
    });

    btn.addEventListener("mouseout", () => {
      btn.style.boxShadow = "none";
    });
  }
}

// Звичайні кнопки
const btn1 = new Button("Click me", "2px solid blue", "blue", "white");
const btn2 = new Button("Press here", "2px solid green", "green", "lightgreen");
const btn3 = new Button("Click here", "2px solid steelblue", "steelblue", "lightskyblue");

btn1.render();
btn2.render();
btn3.render();

// Кнопки з заокругленими кутами
const rbtn1 = new RoundedButton("Rounded_1", "2px solid green", "green", "lightgreen", "20px");
const rbtn2 = new RoundedButton("Rounded_2", "2px solid orange", "orange", "orange", "20px");
const rbtn3 = new RoundedButton("Rounded_3", "2px solid teal", "teal", "lightcyan", "20px");

rbtn1.render();
rbtn2.render();
rbtn3.render();
