import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import 'solidity-docgen';
import "hardhat-contract-sizer";
import "hardhat-storage-layout-json";
import 'dotenv/config';
import "@nomicfoundation/hardhat-foundry";

const config: HardhatUserConfig = {
  solidity: {
    compilers: [
      {
        version: "0.8.4",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      }
    ]
  },
  networks: {
    mainnet: {
      url: `${process.env.MAINNET_NETWORK}`,
      chainId: 1,
      accounts: [`${process.env.PRIVATEKEY}`]
    },
    holesky: {
      url: `${process.env.HOLESKY_NETWORK}`,
      chainId: 17000,
      accounts: [`${process.env.PRIVATEKEY}`]
    },
    basetest: {
      url: `${process.env.BASETEST_NETWORK}`,
      chainId: 84532,
      accounts: [`${process.env.PRIVATEKEY}`]
    }
  },
  contractSizer: {
    alphaSort: true,
    disambiguatePaths: false,
    runOnCompile: false,
    strict: true,
  },
  tenderly: {
    username: "tenderly", // tenderly username (or organization name)
    project: "project", // project name
    privateVerification: false // if true, contracts will be verified privately, if false, contracts will be verified publicly
  },
  etherscan: {
    apiKey: {
      mainnet: "YOUR_ETHERSCAN_API_KEY",
      holesky: "YOUR_ETHERSCAN_API_KEY",
      blast_sepolia: "blast_sepolia"
    },
    customChains: [
      {
        network: "blast_sepolia",
        chainId: 168587773,
        urls: {
          apiURL: "https://api.routescan.io/v2/network/testnet/evm/168587773/etherscan",
          browserURL: "https://testnet.blastscan.io"
        }
      }
    ]
  }
};

export default config;