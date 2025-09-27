const line = document.getElementById("linechart");

new Chart(line, {
  type: "line",
  data: {
    labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
    datasets: [
      {
        label: "Title",
        data: [12, 19, 3, 5, 2, 3],
        borderWidth: 1,
        backgroundColor: ["#299863"],
        borderColor: ["#299863"],
      },
    ],
  },
  options: {
    responsive: true,
  },
});

// =======================================>
const circle = document.getElementById("circlechart");

new Chart(circle, {
  type: "doughnut",
  data: {
    labels: ["Male", "Female", "Other"],
    datasets: [
      {
        label: "Title",
        data: [15, 20, 5],
        borderWidth: 1,
      },
    ],
  },
  options: {
    responsive: true,
  },
});
