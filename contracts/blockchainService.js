const abi = [
    'function recordCrop(string cropId, uint256 timestamp, bytes32 dataHash)',
    'function getCropRecord(string cropId) view returns (uint256 timestamp, bytes32 dataHash, bool exists)',
  ];