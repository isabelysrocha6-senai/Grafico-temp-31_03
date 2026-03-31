const ctx = document.getElementById("grafico").getContext("2d");

let dados = [10, 20, 30, 40, 50];

const grafico = new Chart(ctx, {
  type: "line",
  data: {
    labels: ["1", "2", "3", "4", "5"],
    datasets: [
      {
        label: "Temperatura",
        data: dados,
        borderWidth: 2,
        borderColor: "#fff",
        backgroundColor: "rgba(77, 67, 67, 0.2)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
      },
    ],
  },
  options: {
    animation: {
      duration: 1500,
      easing: "easeInOutQuad",
    },
  },
});
function atualizarDados() {
  dados.shift();

let numero = Math.floor(Math.random() * (30 - (-5) + 1)) + (-5);
  dados.push(numero);

  grafico.update("active");
}
setInterval(atualizarDados, 5000);