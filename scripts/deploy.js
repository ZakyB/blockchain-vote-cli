const { ethers } = require("hardhat");

async function main() {
  const candidates = process.env.CANDIDATES
    ? process.env.CANDIDATES.split(",").map(s => s.trim()).filter(Boolean)
    : ["Alice", "Bob", "Charlie"];
  if (candidates.length < 2) throw new Error("Provide at least 2 candidates");

  const Voting = await ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(candidates);
  await voting.waitForDeployment();

  const addr = await voting.getAddress();
  console.log("Voting deployed to:", addr);
  console.log("Candidates:", candidates);
}

main().catch((e) => { console.error(e); process.exit(1); });
