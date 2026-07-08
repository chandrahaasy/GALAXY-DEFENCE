function sortBasesByPower(galaxy) {
    const bases = [];
    for (let s = 0; s < galaxy.length; s++) {
      for (let p = 0; p < galaxy[s].length; p++) {
        for (let b = 0; b < galaxy[s][p].length; b++) {
          bases.push(galaxy[s][p][b]);
        }
      }
    }
    for (let i = 0; i < bases.length - 1; i++) {
      for (let j = 0; j < bases.length - i - 1; j++) {
        if (bases[j][7] < bases[j + 1][7]) { 
          let temp = bases[j];
          bases[j] = bases[j + 1];
          bases[j + 1] = temp;
        }
      }
    }
    return bases;
  }
  module.exports = {sortBasesByPower,};