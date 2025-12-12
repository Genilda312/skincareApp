window.onload = function () {
  const savedType = localStorage.getItem("skinType");
  if (savedType) {
    document.getElementById("skinType").value = savedType;
    generateRoutine();
  }
};

function generateRoutine() {
  const type = document.getElementById("skinType").value;
  const result = document.getElementById("result");

  localStorage.setItem("skinType", type);

  let routine = "";

  switch(type) {
    case "ndrydhur":
      routine = `
        <h3>Lëkurë e Yndyrshme</h3>
        <ul>
          <li>✔ Pastrues xhel 2x në ditë</li>
          <li>✔ Tonik pa alkool</li>
          <li>✔ Serum me Niacinamide</li>
          <li>✔ Hidratues i lehtë (gel)</li>
          <li>✔ SPF 50 çdo mëngjes</li>
        </ul>`;
      break;

    case "thate":
      routine = `
        <h3>Lëkurë e Thatë</h3>
        <ul>
          <li>✔ Pastrues i butë kremoz</li>
          <li>✔ Serum me acid hialuronik</li>
          <li>✔ Hidratues i trashë</li>
          <li>✔ Vaj natyral (jojoba ose argan)</li>
          <li>✔ SPF 50</li>
        </ul>`;
      break;

    case "miks":
      routine = `
        <h3>Lëkurë Mikse</h3>
        <ul>
          <li>✔ Pastrues xhel në T-zone</li>
          <li>✔ Hidratues i lehtë në zona të yndyrshme</li>
          <li>✔ Hidratues më i fortë në zona të thata</li>
          <li>✔ Serum me Niacinamide</li>
          <li>✔ SPF 50</li>
        </ul>`;
      break;

    case "normale":
      routine = `
        <h3>Lëkurë Normale</h3>
        <ul>
          <li>✔ Pastrues i butë</li>
          <li>✔ Serum me vitamina (Vitamin C)</li>
          <li>✔ Hidratues i balancuar</li>
          <li>✔ SPF 50</li>
        </ul>`;
      break;

    case "sensitive":
      routine = `
        <h3>Lëkurë Sensitive</h3>
        <ul>
          <li>✔ Pastrues shumë i butë</li>
          <li>✔ Produkte pa aromë</li>
          <li>✔ Serum me Centella ose Aloe Vera</li>
          <li>✔ Hidratues qetësues</li>
          <li>✔ SPF mineral</li>
        </ul>`;
      break;

    default:
      routine = "<p>Ju lutem zgjidhni një tip lëkure!</p>";
  }

  result.innerHTML = routine;
  result.style.display = "block";
}
