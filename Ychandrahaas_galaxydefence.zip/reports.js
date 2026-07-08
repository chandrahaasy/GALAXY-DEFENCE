function showSampleBase(galaxy) {
    console.log('Sample Base Data:', galaxy[0][0][0]);
  }
  function printSectorReport(galaxy) {
    for (let s = 0; s < galaxy.length; s++) {
      let sectorSoldiersTotal = 0;  
      console.log(`Sector ${s + 1}`);
      for (let p = 0; p < galaxy[s].length; p++) {
        let planetSoldiersTotal = 0;
        console.log(`  Planet ${p + 1}`);
        for (let b = 0; b < galaxy[s][p].length; b++) {
          const base = galaxy[s][p][b];
          console.log(`    Base: ${base[0]}`);
          sectorSoldiersTotal += base[1];
          planetSoldiersTotal += base[1];
        }
        console.log(`  Planet ${p + 1} Total Soldiers: ${planetSoldiersTotal}`);
      }
      console.log(`Sector ${s + 1} Total Soldiers: ${sectorSoldiersTotal}`);
      console.log('------------------------------');
    }
  }
  module.exports = {showSampleBase,printSectorReport,};