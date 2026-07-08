const readline = require('readline');
const { showMenu } = require('./menu.js');
const { generateGalaxy } = require('./generator.js');
const { showSampleBase, printSectorReport } = require('./reports.js');
const { simulateBattle } = require('./battle.js');
const { repairBases } = require('./repair.js');
const { generateDashboard } = require('./dashboard.js');
const { sortBasesByPower } = require('./ranking.js');
const utils = require('./utils.js');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let galaxy = [];
function mainMenu() {
  showMenu();
  rl.question('Your choice: ', handleMenu);
}
function handleMenu(choice) {
  switch (choice.trim()) {
    case '1':
      galaxy = generateGalaxy();
      console.log('Galaxy generated successfully.');
      break;
    case '2':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        showSampleBase(galaxy);
      }
      break;
    case '3':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        printSectorReport(galaxy);
      }
      break;
      case '4':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        sortBasesByPower(galaxy)
      }
      break;
    case '5':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        simulateBattle(galaxy);
        console.log('Battle simulation completed.');
      }
      break;
    case '6':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        repairBases(galaxy);
        console.log('Repair completed.');
      }
      break;
      case '7':
      if (galaxy.length === 0) {
        console.log('Please generate the galaxy first (Option 1).');
      } else {
        generateDashboard(galaxy);
      }
      break;
    case '8':
      console.log('Exiting...');
      rl.close();
      return;
    default:
      console.log('Invalid option, please try again.');
  }
  mainMenu();
}
mainMenu();
rl.on('close', () => {
  console.log('bye!');
  process.exit(0);
});