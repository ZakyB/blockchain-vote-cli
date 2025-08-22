const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting (CLI)", function () {
  it("one vote per address and correct tally", async function () {
    const names = ["Alice", "Bob", "Charlie"];
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy(names);
    await voting.waitForDeployment();

    const [owner, v1, v2, v3, v4] = await ethers.getSigners();

    await voting.connect(v1).vote(0);
    await voting.connect(v2).vote(1);
    await voting.connect(v3).vote(1);
    await voting.connect(v4).vote(2);

    await expect(voting.connect(v1).vote(0)).to.be.revertedWith("Already voted");

    const [resNames, resCounts] = await voting.getResults();
    expect(resNames.map(String)).to.deep.equal(names);
    expect(resCounts.map((x) => x.toString())).to.deep.equal(["1", "2", "1"]);
  });

  it("owner can close", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy(["A", "B"]);
    await voting.waitForDeployment();

    const [owner, voter] = await ethers.getSigners();
    await voting.connect(owner).close();
    await expect(voting.connect(voter).vote(0)).to.be.revertedWith("Voting closed");
  });
});
