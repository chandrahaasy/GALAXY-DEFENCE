function repairBases(galaxy) {
    for (let i = 0; i < 100; i++) {
      const s = Math.floor(Math.random() * galaxy.length);
      const p = Math.floor(Math.random() * galaxy[s].length);
      const b = Math.floor(Math.random() * galaxy[s][p].length);
      const base = galaxy[s][p][b];
      base[6] += Math.floor(Math.random() * 10);
      base[5] += Math.floor(Math.random() * 10);
      base[7] += Math.floor(Math.random() * 10);
      base[8] += Math.floor(Math.random() * 10);
    }
    console.log('Repair completed.');
  }
  module.exports = {repairBases,};