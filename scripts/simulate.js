const { ethers } = require("hardhat");

async function main() {
  const names = ["Alice", "Bob", "Charlie"];
  const Voting = await ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(names);
  await voting.waitForDeployment();
  const address = await voting.getAddress();
  console.log("Deployed Voting at:", address);

  const [owner, v1, v2, v3, v4] = await ethers.getSigners();

  await (await voting.connect(v1).vote(0)).wait(); // Alice
  await (await voting.connect(v2).vote(1)).wait(); // Bob
  await (await voting.connect(v3).vote(1)).wait(); // Bob
  await (await voting.connect(v4).vote(2)).wait(); // Charlie

  try { await voting.connect(v1).vote(0); } catch (_) { console.log("Double vote prevented as expected."); }

  const [resNames, resCounts] = await voting.getResults();
  console.log("\n=== Results BEFORE close ===");
  resNames.forEach((n, i) => console.log(`${n}: ${resCounts[i].toString()} vote(s)`));

  await (await voting.connect(owner).close()).wait();
  console.log("\nVote closed.");

  const [names2, counts2] = await voting.getResults();
  console.log("\n=== Final Results ===");
  names2.forEach((n, i) => console.log(`${n}: ${counts2[i].toString()} vote(s)`));
}

main().catch((e) => { console.error(e); process.exit(1); });
