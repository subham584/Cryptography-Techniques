const urlParams = new URLSearchParams(window.location.search);
const cipherType = urlParams.get("type");

// Set title
const titleEl = document.getElementById("cipher-title");
if (cipherType) {
  titleEl.innerText = `${capitalize(cipherType)} Cipher`;
} else {
  titleEl.innerText = "Unknown Cipher";
}

const keySection = document.getElementById("key-section");

const cipherConfig = {
  caesar: {
    label: "Shift:",
    input: `<input type="number" id="key" min="1" max="25" value="3">`,
    script: "../Caesar/script.js",
  },
  vigenere: {
    label: "Keyword:",
    input: `<input type="text" id="key" placeholder="Enter keyword">`,
    script: "../Vigenere/script.js",
  },
  atbash: {
    label: null, // no key required
    input: `<p><b>No key required for Atbash Cipher.</b></p>`,
    script: "../Atbash/script.js",
  },
  playfair: {
    label: "Keyword:",
    input: `<input type="text" id="key" placeholder="Enter keyword">`,
    script: "../Playfair/script.js",
  },
  "rail-fence": {
    label: "Number of Rails:",
    input: `<input type="number" id="key" min="2" value="3">`,
    script: "../Rail-Fence/script.js",
  },
  columnar: {
    label: "Keyword:",
    input: `<input type="text" id="key" placeholder="Enter keyword">`,
    script: "../Columnar-Transposition/script.js",
  },
  hill: {
    label: "Key Matrix:",
    input: `<input type="text" id="key" placeholder="Enter key matrix">`,
    script: "../Hill/script.js",
  },
};

if (cipherConfig[cipherType]) {
  const cfg = cipherConfig[cipherType];

  keySection.innerHTML = cfg.label
    ? `<label for="key"><b>${cfg.label}</b></label> ${cfg.input}`
    : cfg.input;

  loadScript(cfg.script);
} else {
  keySection.innerHTML = `<p><i>Invalid cipher selected.</i></p>`;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function loadScript(src) {
  const script = document.createElement("script");
  script.src = src;
  document.body.appendChild(script);
}
