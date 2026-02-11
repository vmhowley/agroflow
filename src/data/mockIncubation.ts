export const incubationBatches = [
  {
    id: "#BAT-2026-089",
    breed: "Rhode Island Red",
    startDate: "2026-01-23",
    currentDay: 19, // Calculado: Hoy - startDate
    totalEggs: 350,
    incubator: "A-04",
    status: "near_hatching",
    alert: false,
  },
  {
    id: "#BAT-2026-092",
    breed: "Leghorn",
    startDate: "2026-01-31",
    currentDay: 11,
    totalEggs: 500,
    incubator: "B-01",
    status: "in_progress",
    alert: false,
  },
  {
    id: "#BAT-2026-088",
    breed: "Mixed Breed",
    startDate: "2026-01-22",
    currentDay: 20,
    totalEggs: 150,
    incubator: "C-01",
    status: "alert",
    alert: true,
    alertMessage: "Overdue Check",
  },
];
