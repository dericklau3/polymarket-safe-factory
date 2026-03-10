import { ethers, artifacts, network } from "hardhat";
import { readJson, deployContract, executeTx } from "./utils";

async function main() {
    const [deployer] = await ethers.getSigners();

    const networkName = network.name;
    console.log("current network:", networkName);

    const contractPath = `config/contracts.json`;

    const options = { signer: deployer };
    await deployContract("GnosisSafeL2", "gnosisSafeL2", options, null, []);
    await deployContract("CompatibilityFallbackHandler", "compatibilityFallbackHandler", options, null, []);
    
    const contracts = readJson(contractPath);

    await deployContract("SafeProxyFactory", "safeProxyFactory", options, null, [
     [
        contracts.gnosisSafeL2.address,
        contracts.compatibilityFallbackHandler.address
     ]
    ]);

    console.log("finished");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
