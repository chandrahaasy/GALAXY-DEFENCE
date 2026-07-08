function findMaxSoldiers(galaxy) {
    let max = -1;
    let maxBase = null;
    for (let s = 0; s < galaxy.length; s++) {
      for (let p = 0; p < galaxy[s].length; p++) {
        for (let b = 0; b < galaxy[s][p].length; b++) {
          const base = galaxy[s][p][b];
          if (base[1] > max) {
            max = base[1];
            maxBase = base;
          }
        }
      }
    }
    if (maxBase) {
      console.log('Base with max soldiers:', maxBase);
    }
  }