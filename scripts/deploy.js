
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

const deploymentPath = path.join(__dirname, "..", "deployment.json");

async function main() {
  console.log("Memulai deployment HalalChain...");

  const accounts = await hre.ethers.getSigners();

  const pengusaha = accounts[0];
  const lph = accounts[1];
  const bpjph = accounts[2];

  console.log("Pengusaha:", pengusaha.address);
  console.log("LPH:", lph.address);
  console.log("BPJPH:", bpjph.address);

  if (
    pengusaha.address.toLowerCase() === lph.address.toLowerCase() ||
    pengusaha.address.toLowerCase() === bpjph.address.toLowerCase() ||
    lph.address.toLowerCase() === bpjph.address.toLowerCase()
  ) {
    throw new Error("Ketiga wallet harus berbeda!");
  }

  const ContractFactory =
    await hre.ethers.getContractFactory("HalalChain");

  const contract = await ContractFactory.deploy(
    lph.address,
    bpjph.address
  );

  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  const network = await hre.ethers.provider.getNetwork();
  const deploymentReceipt = await contract.deploymentTransaction().wait();

  const deploymentData = {
    contractName: "HalalChain",
    address: contractAddress,
    network: hre.network.name,
    chainId: Number(network.chainId),
    blockNumber: Number(deploymentReceipt.blockNumber),
    deployer: pengusaha.address,
    pengusaha: pengusaha.address,
    lph: lph.address,
    bpjph: bpjph.address,
  };

  fs.writeFileSync(
    deploymentPath,
    JSON.stringify(deploymentData, null, 2)
  );

  console.log("\nDeployment Berhasil!");
  console.log("Contract:", contractAddress);
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", Number(network.chainId));
  console.log("Data tersimpan di deployment.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
