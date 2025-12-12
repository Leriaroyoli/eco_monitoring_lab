// utils/aqiCalculator.js
// Норми ГДК (умовні, для прикладу)
const LIMITS = {
    pm25: 25,   // Середньодобова норма ВООЗ
    pm10: 50,
    no2: 40,
    so2: 125,
    o3: 100
};

function calculateAQI(data) {
    const subIndices = {};
    let maxIndex = 0;

    for (const [pollutant, value] of Object.entries(data)) {
        if (LIMITS[pollutant] && value >= 0) {
            const index = (100 * value) / LIMITS[pollutant];
            subIndices[pollutant] = parseFloat(index.toFixed(2));

            if (index > maxIndex) {
                maxIndex = index;
            }
        }
    }

    let category = "Добре";
    let color = "#4CAF50"; // Зелений

    if (maxIndex > 50) { category = "Помірно"; color = "#FFC107"; } // Жовтий
    if (maxIndex > 100) { category = "Шкідливо для чутливих"; color = "#FF9800"; } // Оранжевий
    if (maxIndex > 150) { category = "Шкідливо"; color = "#f44336"; } // Червоний
    if (maxIndex > 200) { category = "Дуже шкідливо"; color = "#9C27B0"; } // Фіолетовий

    return {
        aqi: parseFloat(maxIndex.toFixed(2)),
        category,
        color,
        subIndices
    };
}

module.exports = { calculateAQI };