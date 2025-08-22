const { ethers } = require("hardhat");

/**
 * Usage:
 *   VOTING_ADDR=0x... CANDIDATE=1 FROM_INDEX=2 npx hardhat run scripts/vote.js --network localhost
 */
async function main() {
  const address = process.env.VOTING_ADDR;
  const candidate = Number(process.env.CANDIDATE ?? "0");
  const fromIndex = Number(process.env.FROM_INDEX ?? "1");

  if (!address) throw new Error("Set VOTING_ADDR env var");
  if (Number.isNaN(candidate)) throw new Error("Set CANDIDATE to a number");

  const voting = await ethers.getContractAt("Voting", address);
  const signers = await ethers.getSigners();
  const from = signers[fromIndex];
  if (!from) throw new Error(`No signer at index ${fromIndex}`);

  console.log("Voting from:", await from.getAddress(), "for candidate:", candidate);
  const tx = await voting.connect(from).vote(candidate);
  const receipt = await tx.wait();
  console.log("Vote tx mined in block", receipt.blockNumber);
}

main().catch((e) => { console.error(e); process.exit(1); });
