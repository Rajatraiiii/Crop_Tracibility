const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CropTraceability", function () {
  let contract;

  beforeEach(async function () {
    const CropTraceability = await ethers.getContractFactory("CropTraceability");
    contract = await CropTraceability.deploy();
  });

  it("Should record and retrieve a crop", async function () {
    const cropId = "CROP-ABC12345";
    const timestamp = Math.floor(Date.now() / 1000);
    const dataHash = "0x" + "a".repeat(64);

    await contract.recordCrop(cropId, timestamp, dataHash);
    const [ts, hash, exists] = await contract.getCropRecord(cropId);

    expect(exists).to.be.true;
    expect(ts).to.equal(timestamp);
    expect(hash).to.equal(dataHash);
  });

  it("Should reject duplicate record", async function () {
    const cropId = "CROP-DUP";
    await contract.recordCrop(cropId, 1, "0x" + "b".repeat(64));
    await expect(contract.recordCrop(cropId, 2, "0x" + "c".repeat(64)))
      .to.be.revertedWithCustomError(contract, "CropAlreadyRecorded");
  });
});