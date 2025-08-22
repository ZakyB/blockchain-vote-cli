const { ethers } = require("hardhat");

/**
 * Usage:
 *   VOTING_ADDR=0x... npx hardhat run scripts/close.js --network localhost
 */
async function main() {
  const address = process.env.VOTING_ADDR;
  if (!address) throw new Error("Set VOTING_ADDR env var");

  const voting = await ethers.getContractAt("Voting", address);
  const [owner] = await ethers.getSigners();
  const tx = await voting.connect(owner).close();
  const receipt = await tx.wait();
  console.log("Vote closed in block", receipt.blockNumber);
}

main().catch((e) => { console.error(e); process.exit(1); });
