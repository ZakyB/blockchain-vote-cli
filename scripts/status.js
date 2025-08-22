const { ethers } = require("hardhat");

/**
 * Usage:
 *   VOTING_ADDR=0x... npx hardhat run scripts/status.js --network localhost
 */
async function main() {
  const address = process.env.VOTING_ADDR;
  if (!address) throw new Error("Set VOTING_ADDR env var");

  const voting = await ethers.getContractAt("Voting", address);
  const [owner, ...rest] = await ethers.getSigners();

  const isOpen = await voting.isOpen();
  console.log("Contract:", address);
  console.log("Owner:   ", await owner.getAddress());
  console.log("isOpen:  ", isOpen);

  for (let i = 0; i < Math.min(5, rest.length); i++) {
    const acc = rest[i];
    const hv = await voting.hasVoted(await acc.getAddress());
    console.log(`hasVoted[signer ${i+1}]:`, hv);
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
