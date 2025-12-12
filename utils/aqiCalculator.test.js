const { expect } = require('chai');
const { calculateAQI } = require('./aqiCalculator');

describe('AQI Calculator Unit Tests', () => {
    it('правильно розрахувати індекс для "Доброї" якості', () => {
        const input = { pm25: 10, pm10: 20 };
        const result = calculateAQI(input);
        expect(result.aqi).to.equal(40);
        expect(result.category).to.equal('Добре');
    });


    it('визначити категорію "Помірно" при перевищенні', () => {
        const input = { pm25: 15, pm10: 40 };
        const result = calculateAQI(input);
        expect(result.aqi).to.equal(80);
        expect(result.category).to.equal('Помірно');
    });

    it('ігнорувати невідомі речовини або від’ємні значення', () => {
        const input = { pm25: 10, unknownGas: 500, pm10: -50 };
        const result = calculateAQI(input);
        expect(result.aqi).to.equal(40);
    });

    it('повертати 0, якщо даних немає', () => {
        const result = calculateAQI({});
        expect(result.aqi).to.equal(0);
    });
});