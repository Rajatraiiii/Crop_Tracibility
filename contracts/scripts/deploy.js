const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const CropTraceability = await hre.ethers.getContractFactory("CropTraceability");
  const contract = await CropTraceability.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("CropTraceability deployed to:", address);
  console.log("Set in backend .env: CONTRACT_ADDRESS=" + address);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});