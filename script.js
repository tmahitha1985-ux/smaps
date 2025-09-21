// Mock Data for demonstration
let namasteCodes = [];
const icdCodes = [
    { code: "ICD-A01", disease: "Fever" },
    { code: "ICD-B02", disease: "Cough" },
    { code: "ICD-C03", disease: "Headache" }
];
let mappings = {};
let loggedIn = false;

// OAuth Login Simulation
const loginBtn = document.getElementById('loginBtn');
const loginStatus = document.getElementById('loginStatus');
loginBtn.addEventListener('click', () => {
    loggedIn = true;
    loginStatus.textContent = "Logged in successfully with ABHA ID!";
});

// CSV Upload
const uploadBtn = document.getElementById('uploadBtn');
const csvFile = document.getElementById('csvFile');
const uploadStatus = document.getElementById('uploadStatus');

uploadBtn.addEventListener('click', () => {
    if (!csvFile.files.length) {
        alert("Please select a CSV file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const text = e.target.result;
        namasteCodes = parseCSV(text);
        uploadStatus.textContent = Uploaded ${namasteCodes.length} NAMASTE codes successfully!;
    };
    reader.readAsText(csvFile.files[0]);
});

// Simple CSV Parser
function parseCSV(text) {
    const lines = text.split('\n');
    return lines.map(line => {
        const [code, disease] = line.split(',');
        return { code: code.trim(), disease: disease.trim() };
    });
}

// Auto-complete Search
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    searchResults.innerHTML = '';
    if (!query) return;

    const results = namasteCodes.filter(n => n.code.toLowerCase().includes(query) || n.disease.toLowerCase().includes(query));
    results.forEach(r => {
        const div = document.createElement('div');
        div.textContent = ${r.code} - ${r.disease};
        div.addEventListener('click', () => selectNamaste(r));
        searchResults.appendChild(div);
    });
});

const namasteCodeInput = document.getElementById('namasteCode');
const icdCodeInput = document.getElementById('icdCode');
const translateBtn = document.getElementById('translateBtn');
const problemList = document.getElementById('problemList');

function selectNamaste(namaste) {
    namasteCodeInput.value = namaste.code;
    const mappedICD = mappings[namaste.code] || '';
    icdCodeInput.value = mappedICD;
}

// Translation (NAMASTE ↔ ICD)
translateBtn.addEventListener('click', () => {
    if (!namasteCodeInput.value) return;

    let currentICD = icdCodeInput.value;
    if (!currentICD) {
        // Auto-map first ICD code for demo
        currentICD = icdCodes[0].code;
        icdCodeInput.value = currentICD;
    }

    // Save mapping
    mappings[namasteCodeInput.value] = currentICD;

    // Add to patient problem list
    const li = document.createElement('li');
    li.textContent = ${namasteCodeInput.value} ↔ ${currentICD};
    problemList.appendChild(li);
});