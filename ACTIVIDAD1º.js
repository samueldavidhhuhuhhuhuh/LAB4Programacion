function isDateTomorrowYesterdayFutureOrPast(date) {
  const now = new Date();
  const today = now.getDate();
  const dateDay = date.getDate();

  if (dateDay - 1 === today) {
    return "Tomorrow";
  } else if (dateDay + 1 === today) {
    return "Yesterday";
  } else if (dateDay > today) {
    return "Future";
  } else {
    return "Past";
  }
}

describe('isDateTomorrowYesterdayFutureOrPast', () => {
  beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date(2022, 3, 12));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('Prueba 1: Debería retornar "Yesterday" para el 11 de Abril de 2022', () => {
    const date = new Date(2022, 3, 11);
    expect(isDateTomorrowYesterdayFutureOrPast(date)).toBe("Yesterday");
  });

  test('Prueba 2: Debería retornar "Tomorrow" para el 13 de Abril de 2022', () => {
    const date = new Date(2022, 3, 13);
    expect(isDateTomorrowYesterdayFutureOrPast(date)).toBe("Tomorrow");
  });

  test('Prueba 3: Debería retornar "Future" para una fecha lejana (2024)', () => {
    const date = new Date(2024, 3, 17);
    expect(isDateTomorrowYesterdayFutureOrPast(date)).toBe("Future");
  });

  test('Prueba 4: Debería retornar "Past" para una fecha antigua (2020)', () => {
    const date = new Date(2020, 3, 10);
    expect(isDateTomorrowYesterdayFutureOrPast(date)).toBe("Past");
  });
});
module.exports = { isDateTomorrowYesterdayFutureOrPast };