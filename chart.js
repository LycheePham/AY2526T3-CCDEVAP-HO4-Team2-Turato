// Bar Chart - Frequency of Dice Rolls
const barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["1", "2", "3", "4", "5", "6"],
        datasets: [{
            label: "Frequency",
            data: [10, 15, 12, 18, 14, 11],
            backgroundColor: [
                "red",
                "orange",
                "yellow",
                "green",
                "blue",
                "purple"
            ]
        }]
    }
});

// Line Chart - Dice Results Over Time
const lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: ["Roll 1", "Roll 2", "Roll 3", "Roll 4", "Roll 5", "Roll 6"],
        datasets: [{
            label: "Dice Result",
            data: [3, 5, 2, 6, 4, 1],
            borderColor: "blue",
            fill: false
        }]
    }
});

// Pie Chart - Even vs Odd Rolls
const pieChart = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Even", "Odd"],
        datasets: [{
            data: [60, 40],
            backgroundColor: [
                "green",
                "red"
            ]
        }]
    }
});