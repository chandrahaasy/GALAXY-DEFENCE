function simulateBattle(galaxy) {
    for (let i = 0; i < 200; i++) {
      const s = Math.floor(Math.random() * galaxy.length);
      const p = Math.floor(Math.random() * galaxy[s].length);
      const b = Math.floor(Math.random() * galaxy[s][p].length);
      const base = galaxy[s][p][b];
      base[7] = Math.max(0, base[7] - Math.floor(Math.random() * 10 + 1));
      base[8] = Math.max(0, base[8] - Math.floor(Math.random() * 10 + 1));
      base[6] = Math.max(0, base[6] - Math.floor(Math.random() * 5 + 1));
      base[5] = Math.max(0, base[5] - Math.floor(Math.random() * 5 + 1));
    }
    console.log('Battle simulation complete.');
  }
  module.exports = {simulateBattle,};