const hre = require("hardhat");

async function main() {
    const signers = await hre.ethers.getSigners();
    const provider = hre.ethers.provider;

    console.log("NETWORK:", hre.network.name);

    for (let i = 0; i < 3; i++) {
        const address = await signers[i].getAddress();
        const balance = await provider.getBalance(address);

        console.log(`WALLET ${i}:`, address);
        console.log(`BALANCE ${i}:`, hre.ethers.formatEther(balance), "ETH");
    }
}

main().catch(error => {
    console.error("ERROR:", error.message);
    process.exitCode = 1;
});
