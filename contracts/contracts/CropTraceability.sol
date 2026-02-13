// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title CropTraceability
 * @notice Immutable registry for crop batch records (Crop ID, timestamp, data hash).
 *         Used by Smart Crop Traceability backend to anchor crop data on-chain.
 */
contract CropTraceability {
    struct CropRecord {
        uint256 timestamp;
        bytes32 dataHash;
        bool exists;
    }

    /// @dev cropId (string keccak) => CropRecord
    mapping(bytes32 => CropRecord) private _records;

    event CropRecorded(string indexed cropId, uint256 timestamp, bytes32 dataHash);

    error CropAlreadyRecorded(string cropId);
    error CropIdEmpty();

    /**
     * @notice Record a crop batch on-chain. One-time only; no updates allowed.
     * @param cropId   Unique crop batch identifier (e.g. "CROP-XXXXXXXX")
     * @param timestamp Unix timestamp when the record was created
     * @param dataHash Keccak256 or SHA256 hash of crop metadata (backend sends 0x-prefixed hex)
     */
    function recordCrop(
        string calldata cropId,
        uint256 timestamp,
        bytes32 dataHash
    ) external {
        if (bytes(cropId).length == 0) revert CropIdEmpty();

        bytes32 idHash = keccak256(abi.encodePacked(cropId));
        if (_records[idHash].exists) revert CropAlreadyRecorded(cropId);

        _records[idHash] = CropRecord({
            timestamp: timestamp,
            dataHash: dataHash,
            exists: true
        });

        emit CropRecorded(cropId, timestamp, dataHash);
    }

    /**
     * @notice Get on-chain record for a crop batch.
     * @param cropId Unique crop batch identifier
     * @return timestamp Record creation time (Unix)
     * @return dataHash Stored hash of crop data
     * @return exists True if a record exists for this cropId
     */
    function getCropRecord(string calldata cropId)
        external
        view
        returns (uint256 timestamp, bytes32 dataHash, bool exists)
    {
        bytes32 idHash = keccak256(abi.encodePacked(cropId));
        CropRecord memory r = _records[idHash];
        return (r.timestamp, r.dataHash, r.exists);
    }
}