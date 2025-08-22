const { ethers } = require("hardhat");

/**
 * Usage:
 *   VOTING_ADDR=0x... npx hardhat run scripts/results.js --network localhost
 */
async function main() {
  const address = process.env.VOTING_ADDR;
  if (!address) throw new Error("Set VOTING_ADDR env var");

  const voting = await ethers.getContractAt("Voting", address);
  const [names, counts] = await voting.getResults();

  console.log("\n=== Results ===");
  names.forEach((n, i) => console.log(`${n}: ${counts[i].toString()} vote(s)`));
}

main().catch((e) => { console.error(e); process.exit(1); });
