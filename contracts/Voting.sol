// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Voting {
    struct Candidate { string name; uint256 votes; }

    address public owner;
    bool public isOpen;
    Candidate[] private _candidates;
    mapping(address => bool) public hasVoted;

    event Voted(address indexed voter, uint256 indexed candidateId);
    event Closed(address indexed by);

    modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }

    constructor(string[] memory names) {
        require(names.length >= 2, "Need at least 2 candidates");
        owner = msg.sender;
        isOpen = true;
        for (uint i = 0; i < names.length; i++) {
            _candidates.push(Candidate({name: names[i], votes: 0}));
        }
    }

    function candidatesCount() external view returns (uint256) {
        return _candidates.length;
    }

    function getCandidate(uint256 index) external view returns (string memory name, uint256 votes) {
        require(index < _candidates.length, "Invalid index");
        Candidate storage c = _candidates[index];
        return (c.name, c.votes);
    }

    function getResults() external view returns (string[] memory names, uint256[] memory votes) {
        uint len = _candidates.length;
        names = new string[](len);
        votes = new uint256[](len);
        for (uint i = 0; i < len; i++) {
            names[i] = _candidates[i].name;
            votes[i] = _candidates[i].votes;
        }
    }

    function vote(uint256 candidateId) external {
        require(isOpen, "Voting closed");
        require(!hasVoted[msg.sender], "Already voted");
        require(candidateId < _candidates.length, "Invalid candidate");
        hasVoted[msg.sender] = true;
        _candidates[candidateId].votes += 1;
        emit Voted(msg.sender, candidateId);
    }

    function close() external onlyOwner {
        require(isOpen, "Already closed");
        isOpen = false;
        emit Closed(msg.sender);
    }
}
