require("@nomiclabs/hardhat-waffle");

module.exports = {
  solidity: {
    compilers: [
      { version: "0.6.6" },
      { version: "0.5.5" },
      { version: "0.8.8" }
    ],
  },
  networks: {
    hardhat: {
      forking: {
        url: "https://eth-mainnet.g.alchemy.com/v2/9tmIO0RyrhgcPsJhBnvc-",
        blockNumber: 14000000,
      },
    },
  },
  mocha: {
    timeout: 300000,
  },
};