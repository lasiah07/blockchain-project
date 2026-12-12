const solc = require("solc");
const smtchecker = require("solc/smtchecker");
const smtsolver = require("solc/smtsolver");

const solver = smtsolver.availableSolvers.find(s => s.name === "z3");

if (!solver) {
    console.error("Z3 tidak ditemukan.");
    process.exit(1);
}

const input = {
    language: "Solidity",
    sources: {
        "SMTTest.sol": {
            content: `
                pragma solidity 0.8.24;
                contract SMTTest {
                    function check(uint256 x) public pure {
                        assert(x > 0);
                    }
                }
            `
        }
    },
    settings: {
        modelChecker: {
            engine: "chc",
            solvers: ["smtlib2"],
            targets: ["assert"]
        },
        outputSelection: {
            "*": {
                "*": ["abi"]
            }
        }
    }
};

const output = JSON.parse(
    solc.compile(
        JSON.stringify(input),
        {
            smtSolver: smtchecker.smtCallback(
                smtsolver.smtSolver,
                solver
            )
        }
    )
);

console.log("Compiler:", solc.version());
console.log("Solver:", solver.name);
console.log("\nHASIL SMTChecker:");

for (const item of output.errors || []) {
    console.log(`[${item.severity}] ${item.message}`);
}
