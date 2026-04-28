function calcola() {
    const ragu = Number(document.getElementById("ragu").value);
    const risultato = document.getElementById("risultato");
  
    if (!ragu || ragu <= 0) {
      risultato.innerHTML = "<p>Inserisci un numero valido.</p>";
    } else {
      let soglia;
  
      if (ragu < 1000) {
        soglia = 2;
      } else if (ragu < 5000) {
        soglia = 1;
      } else {
        soglia = 0.5;
      }
  
      const minimo = (soglia * ragu) / (100 - soglia);
      const percentuale = (minimo / (ragu + minimo)) * 100;
  
      risultato.innerHTML = `
        <p>Per iniziare a sentirsi servono almeno:</p>
        <h2>${minimo.toFixed(2)} g</h2>
        <p>Percentuale: <b>${percentuale.toFixed(2)}%</b></p>
      `;
    }
  
    // cambio schermata
    document.getElementById("schermata-input").style.display = "none";
    document.getElementById("schermata-risultato").style.display = "flex";
  }
  
  function tornaIndietro() {
    document.getElementById("schermata-risultato").style.display = "none";
    document.getElementById("schermata-input").style.display = "flex";
  
    document.getElementById("ragu").value = "";
    document.getElementById("risultato").innerHTML = "";
  }