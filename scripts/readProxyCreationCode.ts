import { artifacts, ethers, network } from "hardhat";
import { readJson } from "./utils";

async function main() {
    const artifact = await artifacts.readArtifact(
        "@gnosis.pm/safe-contracts/contracts/proxies/GnosisSafeProxy.sol:GnosisSafeProxy"
    );
    const contracts = readJson("config/contracts.json");
    const safeProxyFactoryAddress = contracts.safeProxyFactory?.address;

    if (!safeProxyFactoryAddress) {
        throw new Error("safeProxyFactory address not found in config/contracts.json");
    }

    const localProxyCreationCode = artifact.bytecode;
    const code = await ethers.provider.getCode(safeProxyFactoryAddress);

    if (code === "0x") {
        throw new Error(
            `No contract deployed at ${safeProxyFactoryAddress} on network ${network.name}. Run with --network <name>.`
        );
    }

    const safeProxyFactory = await ethers.getContractAt(
        "SafeProxyFactory",
        safeProxyFactoryAddress
    );
    const onchainProxyCreationCode = await safeProxyFactory.proxyCreationCode();
    const isEqual =
        localProxyCreationCode.toLowerCase() === onchainProxyCreationCode.toLowerCase();

    console.log("network:", network.name);
    console.log("safeProxyFactory:", safeProxyFactoryAddress);
    console.log("local proxyCreationCode:");
    console.log(localProxyCreationCode);
    console.log("local proxyCreationCode keccak256:", ethers.keccak256(localProxyCreationCode));
    console.log("onchain proxyCreationCode:");
    console.log(onchainProxyCreationCode);
    console.log("onchain proxyCreationCode keccak256:", ethers.keccak256(onchainProxyCreationCode));
    console.log("creationCode matches:", isEqual);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
