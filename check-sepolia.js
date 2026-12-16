const hre = require("hardhat");

async function main() {
    const address = "0x3b971F404742DAEEFC73E48fC4f91C87F2F9c96a";
    const code = await hre.ethers.provider.getCode(address);

    console.log("NETWORK:", hre.network.name);
    console.log("CHAIN_ID:", (await hre.ethers.provider.getNetwork()).chainId.toString());
    console.log("CONTRACT_EXISTS:", code !== "0x");
    console.log("CODE_LENGTH:", (code.length - 2) / 2);
    console.log("BLOCK:", await hre.ethers.provider.getBlockNumber());
}

main().catch(error => {
    console.error("ERROR:", error.message);
    process.exitCode = 1;
});
