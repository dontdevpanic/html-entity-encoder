// ===========================
// Theme Management
// ===========================

const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ===========================
// Entity Encoder
// ===========================

document.querySelectorAll('.entity-encoder').forEach(block => {
    const input = block.querySelector('.code-input');
    const output = block.querySelector('.code-output');
    const encodeBtn = block.querySelector('.encode-btn');
    const copyBtn = block.querySelector('.copy-btn');
    const pasteBtn = block.querySelector('.paste-btn');

    // Encode function - converts text to HTML entities
    function encodeText(str) {
        let encoded = '';
        for (let i = 0; i < str.length; i++) {
            encoded += '&#' + str.charCodeAt(i) + ';';
        }
        return encoded;
    }

    // Paste button click handler
    pasteBtn.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            input.value = text;
            input.focus();

            // Visual feedback
            pasteBtn.classList.add('copied');
            const btnText = pasteBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Paste' ? ' Pasted!' : ' Eingefügt!';

            setTimeout(() => {
                pasteBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        } catch (err) {
            // Clipboard access denied or not available
            console.log('Paste not available:', err);
        }
    });

    // Encode button click handler
    encodeBtn.addEventListener('click', () => {
        const inputText = input.value;

        if (!inputText) {
            return;
        }

        output.value = encodeText(inputText);
        output.focus();
        output.select();

        // Visual feedback
        encodeBtn.classList.add('copied');
        const btnText = encodeBtn.querySelector('svg').nextSibling;
        const originalText = btnText.textContent.trim();
        btnText.textContent = originalText === 'Encode' ? ' Done!' : ' Fertig!';

        setTimeout(() => {
            encodeBtn.classList.remove('copied');
            btnText.textContent = ' ' + originalText;
        }, 1500);
    });

    // Copy button click handler
    copyBtn.addEventListener('click', async () => {
        const outputText = output.value;

        if (!outputText) {
            return;
        }

        try {
            // Modern clipboard API
            await navigator.clipboard.writeText(outputText);

            // Visual feedback
            copyBtn.classList.add('copied');
            const btnText = copyBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Copy' ? ' Copied!' : ' Kopiert!';

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        } catch (err) {
            // Fallback for older browsers
            output.select();
            document.execCommand('copy');

            copyBtn.classList.add('copied');
            const btnText = copyBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Copy' ? ' Copied!' : ' Kopiert!';

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        }
    });
});

// ===========================
// Entity Decoder
// ===========================

document.querySelectorAll('.entity-decoder').forEach(block => {
    const input = block.querySelector('.code-input');
    const output = block.querySelector('.code-output');
    const decodeBtn = block.querySelector('.decode-btn');
    const copyBtn = block.querySelector('.copy-btn');
    const pasteBtn = block.querySelector('.paste-btn');

    // Decode function - converts HTML entities back to text
    function decodeEntities(str) {
        return str.replace(/&#(\d+);/g, (match, dec) => {
            return String.fromCharCode(dec);
        });
    }

    // Paste button click handler
    pasteBtn.addEventListener('click', async () => {
        try {
            const text = await navigator.clipboard.readText();
            input.value = text;
            input.focus();

            // Visual feedback
            pasteBtn.classList.add('copied');
            const btnText = pasteBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Paste' ? ' Pasted!' : ' Eingefügt!';

            setTimeout(() => {
                pasteBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        } catch (err) {
            // Clipboard access denied or not available
            console.log('Paste not available:', err);
        }
    });

    // Decode button click handler
    decodeBtn.addEventListener('click', () => {
        const inputText = input.value;

        if (!inputText) {
            return;
        }

        output.value = decodeEntities(inputText);
        output.focus();
        output.select();

        // Visual feedback
        decodeBtn.classList.add('copied');
        const btnText = decodeBtn.querySelector('svg').nextSibling;
        const originalText = btnText.textContent.trim();
        btnText.textContent = originalText === 'Decode' ? ' Done!' : ' Fertig!';

        setTimeout(() => {
            decodeBtn.classList.remove('copied');
            btnText.textContent = ' ' + originalText;
        }, 1500);
    });

    // Copy button click handler
    copyBtn.addEventListener('click', async () => {
        const outputText = output.value;

        if (!outputText) {
            return;
        }

        try {
            // Modern clipboard API
            await navigator.clipboard.writeText(outputText);

            // Visual feedback
            copyBtn.classList.add('copied');
            const btnText = copyBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Copy' ? ' Copied!' : ' Kopiert!';

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        } catch (err) {
            // Fallback for older browsers
            output.select();
            document.execCommand('copy');

            copyBtn.classList.add('copied');
            const btnText = copyBtn.querySelector('svg').nextSibling;
            const originalText = btnText.textContent.trim();
            btnText.textContent = originalText === 'Copy' ? ' Copied!' : ' Kopiert!';

            setTimeout(() => {
                copyBtn.classList.remove('copied');
                btnText.textContent = ' ' + originalText;
            }, 1500);
        }
    });
});