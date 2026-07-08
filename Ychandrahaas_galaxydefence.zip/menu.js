function showMenu() {
    console.log("\n=== GALAXY DEFENSE COMMAND CENTER ===");
    console.log("1. Generate Galaxy");
    console.log("2. Search");
    console.log("3. Report");
    console.log("4. Ranking");
    console.log("5. Battle");
    console.log("6. Repair");
    console.log("7. Dashboard");
    console.log("8. Exit");
    process.stdout.write("Enter your choice: ");
  }
  module.exports = { showMenu };