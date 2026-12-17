require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");


// Menjaga waktu genesis chain ketika Hardhat direstart
const initialDate = process.env.HC_INITIAL_DATE;
const sepoliaAccounts = [
  process.env.DEPLOYER_PRIVATE_KEY,
  process.env.LPH_PRIVATE_KEY,
  process.env.BPJPH_PRIVATE_KEY,
].filter(Boolean);

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      evmVersion: "cancun",
      modelChecker: {
        engine: "chc",
        targets: ["assert"],
      },
    },
  },

  networks: {
    hardhat: {
      chainId: 31337,
      ...(initialDate ? { initialDate } : {}),
    },

    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337,
    },

    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
      chainId: 11155111,
      accounts: sepoliaAccounts,
    },
  },
};
