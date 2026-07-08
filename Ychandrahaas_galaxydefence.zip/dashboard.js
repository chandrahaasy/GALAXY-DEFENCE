function generateDashboard(galaxy) {
    const totalSectors = galaxy.length;
    let totalPlanets = 0;
    let totalBases = 0;
    let totalSoldiers = 0;
    let totalTanks = 0;
    let totalDrones = 0;
    let totalMissiles = 0;
    let totalPower = 0;
    let totalShield = 0;
    let totalFood = 0;
    let totalFuel = 0;
    let maxSoldiers = -Infinity;
    let minSoldiers = Infinity;
    let strongestBase = null;
    let weakestBase = null;
    let destroyedBasesCount = 0;
    let repairedBasesCount = 0;
    let totalPowerSum = 0;
    let totalFuelSum = 0;
    let totalShieldSum = 0;
    let totalEnemyAttacksSum = 0;

    for (let sector of galaxy) {
        for (let planet of sector) {
            totalPlanets++;
            for (let base of planet) {
                totalBases++;
                const [
                    name, soldiers, tanks, drones, missiles,
                    food, fuel, power, shield, enemyAttacks,
                    destroyedBuildings, medicalKits, communicationSignal,
                    weather, alertLevel, commander
                ] = base;
                totalSoldiers += soldiers;
                totalTanks += tanks;
                totalDrones += drones;
                totalMissiles += missiles;
                totalPower += power;
                totalShield += shield;
                totalFood += food;
                totalFuel += fuel;
                if (soldiers > maxSoldiers) {
                    maxSoldiers = soldiers;
                    strongestBase = base;
                }
                if (soldiers < minSoldiers) {
                    minSoldiers = soldiers;
                    weakestBase = base;
                }
                if (destroyedBuildings && destroyedBuildings > 0) {
                    destroyedBasesCount++;
                }
                totalPowerSum += power;
                totalFuelSum += fuel;
                totalShieldSum += shield;
                totalEnemyAttacksSum += enemyAttacks;
                
            }
        }
    }
    const baseCount = totalBases;
    const avgPower = totalPower / baseCount;
    const avgShield = totalShield / baseCount;
    const avgFood = totalFood / baseCount;
    const avgFuel = totalFuel / baseCount;
    const galaxyHealthIndex = (totalPowerSum / baseCount) +
                              (totalFuelSum / baseCount) +
                              (totalShieldSum / baseCount) -
                              (totalEnemyAttacksSum / baseCount);

    console.log("\n==========================");
    console.log("      GALAXY DASHBOARD      ");
    console.log("==========================");
    console.log(`Total Sectors: ${totalSectors}`);
    console.log(`Total Planets: ${totalPlanets}`);
    console.log(`Total Bases: ${totalBases}`);
    console.log(`Total Soldiers: ${totalSoldiers}`);
    console.log(`Total Tanks: ${totalTanks}`);
    console.log(`Total Drones: ${totalDrones}`);
    console.log(`Total Missiles: ${totalMissiles}`);
    console.log(`Average Power: ${avgPower.toFixed(2)}`);
    console.log(`Average Shield: ${avgShield.toFixed(2)}`);
    console.log(`Average Fuel: ${avgFuel.toFixed(2)}`);
    console.log(`Average Food: ${avgFood.toFixed(2)}`);
    console.log(`Galaxy Health Index: ${galaxyHealthIndex.toFixed(2)}`);
    console.log(`Strongest Base: ${strongestBase ? strongestBase[0] : 'N/A'}`);
    console.log(`Weakest Base: ${weakestBase ? weakestBase[0] : 'N/A'}`);
    console.log(`Destroyed Bases: ${destroyedBasesCount}`);
    console.log("==========================\n");
}
module.exports = { generateDashboard };