
const getShowMoreButton = async () => {
  const response = await fetch("https://catfact.ninja/fact");
  const catFact = await response.json();


  if (catFact.fact.length > 100) {
    return catFact.fact.slice(0, 100).concat('...Show more');
  }

  return catFact.fact;
};

describe('getShowMoreButton', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('Debería agregar "...Show more" si el hecho mide más de 100 caracteres', async () => {
    const longFact = "A".repeat(101);
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({ fact: longFact })
    });

    const result = await getShowMoreButton();
    
    expect(result).toHaveLength(112); 
    expect(result).toContain('...Show more');
  });

  test('No debería agregar nada si el hecho mide 100 caracteres o menos', async () => {
    const shortFact = "Gato pequeño";
    global.fetch.mockResolvedValue({
      json: jest.fn().mockResolvedValue({ fact: shortFact })
    });

    const result = await getShowMoreButton();
    
    expect(result).toBe(shortFact);
    expect(result).not.toContain('...Show more');
  });
});
module.exports = { getShowMoreButton };