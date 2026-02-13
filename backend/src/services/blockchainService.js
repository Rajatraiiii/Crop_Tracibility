const { ethers } = require('ethers');
const config = require('../config/env');

let provider;
let wallet;
let contract;

const getContract = () => {
  if (!config.contractAddress) return null;
  if (contract) return contract;
  try {
    provider = new ethers.JsonRpcProvider(config.blockchainRpcUrl);
    wallet = new ethers.Wallet(config.privateKey, provider);
    const abi = [
      'function recordCrop(string cropId, uint256 timestamp, bytes32 dataHash)',
      'function getCropRecord(string cropId) view returns (uint256 timestamp, bytes32 dataHash, bool exists)',
    ];
    contract = new ethers.Contract(config.contractAddress, abi, wallet);
    return contract;
  } catch (err) {
    console.error('Blockchain init error:', err.message);
    return null;
  }
};

const recordOnChain = async (cropId, dataHash) => {
  const c = getContract();
  if (!c) return { txHash: null, success: false };
  try {
    const tx = await c.recordCrop(cropId, Math.floor(Date.now() / 1000), dataHash);
    await tx.wait();
    return { txHash: tx.hash, success: true };
  } catch (err) {
    console.error('Record crop on chain error:', err.message);
    return { txHash: null, success: false };
  }
};

const verifyOnChain = async (cropId) => {
  const c = getContract();
  if (!c) return { exists: false, timestamp: null, dataHash: null };
  try {
    const [timestamp, dataHash, exists] = await c.getCropRecord(cropId);
    return { exists, timestamp: timestamp?.toString(), dataHash };
  } catch (err) {
    return { exists: false, timestamp: null, dataHash: null };
  }
};

module.exports = { recordOnChain, verifyOnChain, getContract };