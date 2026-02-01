const { isDateTomorrowYesterdayFutureOrPast } = require('./ACTIVIDAD1º.js');

describe('Pruebas para Actividad 1 - Fechas', () => {
  beforeAll(() => {
    // Congelamos el tiempo en el 12 de Abril de 2022
    jest.useFakeTimers().setSystemTime(new Date(2022, 3, 12));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('Prueba 1: new Date(2022, 3, 11) -> Yesterday', () => {
    expect(isDateTomorrowYesterdayFutureOrPast(new Date(2022, 3, 11))).toBe("Yesterday");
  });

  test('Prueba 2: new Date(2022, 3, 13) -> Tomorrow', () => {
    expect(isDateTomorrowYesterdayFutureOrPast(new Date(2022, 3, 13))).toBe("Tomorrow");
  });

  test('Prueba 3: new Date(2024, 3, 17) -> Future', () => {
    expect(isDateTomorrowYesterdayFutureOrPast(new Date(2024, 3, 17))).toBe("Future");
  });

  test('Prueba 4: new Date(2020, 3, 10) -> Past', () => {
    expect(isDateTomorrowYesterdayFutureOrPast(new Date(2020, 3, 10))).toBe("Past");
  });
});