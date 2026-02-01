const { getShowMoreButton } = require('./ACTIVIDAD2º.js');

describe('Pruebas para Actividad 2 - Cat Facts API', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  test('Debería agregar "...Show more" si el texto es > 100 caracteres', async () => {
    const longFact = "A".repeat(110);
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({ fact: longFact })
    });

    const result = await getShowMoreButton();
    expect(result).toContain('...Show more');
    expect(result.length).toBe(112); // 100 + 12 caracteres
  });
});