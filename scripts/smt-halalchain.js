
const fs = require("fs");
const path = require("path");
const solc = require("solc");
const smtchecker = require("solc/smtchecker");
const smtsolver = require("solc/smtsolver");

const dir = path.join(__dirname, "..", "artifacts", "build-info");

if (!fs.existsSync(dir)) {
    throw new Error(
        "Folder artifacts/build-info belum ditemukan. Jalankan npx hardhat compile terlebih dahulu."
    );
}

// Cari build-info terbaru untuk HalalChain.
const files = fs.readdirSync(dir)
    .filter(f => f.endsWith(".json"))
    .map(f => {
        const full = path.join(dir, f);
        return {
            full,
            time: fs.statSync(full).mtimeMs
        };
    })
    .sort((a, b) => b.time - a.time);

let build;

for (const file of files) {
    const data = JSON.parse(
        fs.readFileSync(file.full, "utf8")
    );

    const source = Object.keys(data.input?.sources || {})
        .find(k => k.endsWith("contracts/HalalChain.sol"));

    if (
        source &&
        data.solcVersion === solc.version().split("+")[0]
    ) {
        build = {
            data,
            source
        };
        break;
    }
}

if (!build) {
    throw new Error(
        "Build-info HalalChain dengan compiler 0.8.24 tidak ditemukan."
    );
}

// Pastikan Z3 tersedia.
const solver = smtsolver.availableSolvers.find(
    s => s.name === "z3"
);

if (!solver) {
    throw new Error("Z3 tidak terdeteksi.");
}

// Batasi resource Z3.
solver.params = solver.params.replace(
    /rlimit=\d+/,
    "rlimit=100000"
);

// Salin input kompilasi Hardhat.
const input = JSON.parse(
    JSON.stringify(build.data.input)
);

// Pengaturan SMTChecker.
input.settings.modelChecker = {
    engine: "chc",
    solvers: ["smtlib2"],
    targets: ["assert"],
    contracts: {
        [build.source]: ["HalalChain"]
    }
};

// Kurangi keluaran kompilasi yang tidak diperlukan.
input.settings.outputSelection = {
    "*": {
        "*": ["abi"],
        "": ["ast"]
    }
};

// Nonaktifkan optimizer untuk percobaan analisis ini.
input.settings.optimizer = {
    enabled: false
};

console.log("Menjalankan SMTChecker...");
console.log("Compiler:", solc.version());
console.log("Solver:", solver.name);
console.log("Kontrak:", build.source);
console.log("Target: assert");
console.log("Resource limit Z3: 100000");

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

console.log("\nHASIL PEMERIKSAAN:");

const errors = output.errors || [];

if (errors.length === 0) {
    console.log("Tidak ada pesan peringatan atau kesalahan.");
}

for (const item of errors) {
    console.log(
        `[${item.severity}] ${item.message}`
    );
}

const hasError = errors.some(
    e => e.severity === "error"
);

const hasAssertionResult = errors.some(
    e => /CHC:.*(Assertion|assertion)/i.test(e.message)
);

if (hasError) {
    console.log("\nPemeriksaan gagal.");
    process.exitCode = 1;
} else if (hasAssertionResult) {
    console.log("\nSMTChecker menghasilkan pesan terkait assertion.");
} else {
    console.log(
        "\nKompilasi pemeriksaan selesai, tetapi belum ada hasil pembuktian assertion yang teridentifikasi."
    );
}
