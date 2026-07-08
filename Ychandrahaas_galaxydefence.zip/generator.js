function createBase() {
    const weatherOptions = ["Sunny", "Rain", "Storm", "Snow", "Dust", "Fog"];
    return [
      "Base_" + Math.floor(Math.random() * 1000),
      Math.floor(Math.random() * 1000) + 100,
      Math.floor(Math.random() * 50) + 10,
      Math.floor(Math.random() * 20),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 100),
      Math.floor(Math.random() * 20),
      Math.floor(Math.random() * 50),
      weatherOptions[Math.floor(Math.random() * weatherOptions.length)],
      Math.floor(Math.random() * 5) + 1,
      ["MAHESH", "ARJUN", "PRABHAS", "RAM"][Math.floor(Math.random() * 4)]
    ];
  }
  
  function generateGalaxy() {
    const galaxy = [];
    for (let s = 0; s < 8; s++) {
      const sector = [];
      for (let p = 0; p < 10; p++) {
        const planet = [];
        for (let b = 0; b < 15; b++) {
          planet.push(createBase());
        }
        sector.push(planet);
      }
      galaxy.push(sector);
    }
    return galaxy;
  }
  module.exports = { createBase, generateGalaxy };