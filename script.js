// Terminal Animation Script
// Interactive terminal with typing animation and JSON syntax highlighting

class Terminal {
    constructor() {
        this.outputElement = document.getElementById('terminal-output');
        this.inputElement = document.getElementById('terminal-input');
        this.promptElement = document.getElementById('prompt');
        this.cursorElement = document.querySelector('.cursor');
        this.isAnimating = false;
        this.currentCommand = '';
        this.commandQueue = [
            'cat profile.json',
            'cat work.json',
            'cat interests.json',
            'cat contact.json'
        ];
        this.queueIndex = 0;
        this.waitingForEnter = false;

        this.init();
    }

    init() {
        // Set up prompt
        if (this.promptElement) {
            this.promptElement.textContent = 'root@localhost:~$ ';
        }

        // Display banner immediately
        this.displayBannerSync();

        // Start animation sequence
        this.startAnimation();

        // Set up event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && this.waitingForEnter) {
                e.preventDefault();
                this.handleEnterKey();
            } else if (!this.isAnimating && !this.waitingForEnter) {
                this.handleInteractiveInput(e);
            }
        });

        // Click/tap to continue animation (mobile support)
        document.addEventListener('click', () => {
            if (this.waitingForEnter) {
                this.handleEnterKey();
            } else if (this.inputElement && !this.isAnimating) {
                this.inputElement.focus();
            }
        });

        // Touch support for mobile
        document.addEventListener('touchend', (e) => {
            if (this.waitingForEnter) {
                e.preventDefault();
                this.handleEnterKey();
            }
        });
    }

    handleEnterKey() {
        this.waitingForEnter = false;
        document.body.classList.remove('terminal-waiting');

        // Remove the "Press Enter" hint
        const hints = this.outputElement.querySelectorAll('.hint');
        if (hints.length > 0) {
            hints[hints.length - 1].remove();
        }

        this.queueIndex++;

        if (this.queueIndex < this.commandQueue.length) {
            this.executeNextCommand();
        } else {
            this.finishAnimation();
        }
    }

    handleInteractiveInput(e) {
        if (!this.inputElement) return;

        if (e.key === 'Enter') {
            e.preventDefault();
            const command = this.inputElement.textContent.trim();
            this.inputElement.textContent = '';
            this.executeCommand(command);
        } else if (e.key === 'Backspace') {
            e.preventDefault();
            const text = this.inputElement.textContent;
            this.inputElement.textContent = text.slice(0, -1);
        } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            this.inputElement.textContent += e.key;
        }
    }

    async startAnimation() {
        this.isAnimating = true;
        await this.sleep(5000); // Initial delay - give user time to realize it's a terminal
        this.executeNextCommand();
    }

    async executeNextCommand() {
        if (this.queueIndex >= this.commandQueue.length) {
            this.finishAnimation();
            return;
        }

        const command = this.commandQueue[this.queueIndex];
        await this.typeCommand(command);
        await this.sleep(300);
        await this.executeCommand(command, true);

        if (this.queueIndex < this.commandQueue.length - 1) {
            this.addOutput('<span class="text-bright-black">[Press Enter or tap to continue...]</span>', 'hint');
            this.waitingForEnter = true;
            document.body.classList.add('terminal-waiting');
        } else {
            this.handleEnterKey();
        }
    }

    async typeCommand(command) {
        if (!this.inputElement) return;

        this.inputElement.textContent = '';

        for (let char of command) {
            this.inputElement.textContent += char;
            this.scrollToBottom();
            await this.sleep(this.getTypingDelay());
        }
    }

    async executeCommand(command, isAnimation = false) {
        const trimmedCommand = command.trim();

        if (!trimmedCommand) return;

        // Add command to output with styled prompt
        const styledPrompt = `<span class="prompt-user">root</span><span class="prompt-at">@</span><span class="prompt-host">localhost</span><span class="prompt-symbol">:</span><span class="prompt-path">~</span><span class="prompt-symbol">$ </span>${trimmedCommand}`;
        this.addOutput(styledPrompt, 'command');

        // Clear input
        if (this.inputElement) {
            this.inputElement.textContent = '';
        }

        // Parse command
        const parts = trimmedCommand.split(' ');
        const cmd = parts[0];
        const args = parts.slice(1);

        switch (cmd) {
            case 'cat':
                if (args.length === 0) {
                    this.addOutput('cat: missing file operand', 'error');
                } else {
                    await this.catFile(args[0], isAnimation);
                }
                break;
            case 'help':
                this.showHelp();
                break;
            case 'clear':
                this.clearTerminal();
                break;
            default:
                this.addOutput(`Command not found: ${cmd}`, 'error');
                this.addOutput('Type "help" for available commands', 'hint');
        }

        this.scrollToBottom();
    }

    async catFile(filename, isAnimation = false) {
        try {
            const response = await fetch(`./data/${filename}`);

            if (!response.ok) {
                this.addOutput(`cat: ${filename}: No such file or directory`, 'error');
                return;
            }

            const content = await response.text();

            try {
                const json = JSON.parse(content);
                const formatted = this.formatJSON(json);

                if (isAnimation) {
                    await this.typeJSON(formatted);
                } else {
                    this.addOutput(formatted, 'json');
                }
            } catch (e) {
                // Not JSON, output as plain text
                this.addOutput(content, 'text');
            }
        } catch (error) {
            this.addOutput(`cat: ${filename}: Error reading file`, 'error');
        }
    }

    formatJSON(obj, indent = 0) {
        const spaces = '  '.repeat(indent);
        const nextSpaces = '  '.repeat(indent + 1);
        let html = '';

        if (Array.isArray(obj)) {
            html += '<span class="json-bracket">[</span>\n';
            obj.forEach((item, index) => {
                html += nextSpaces;
                html += this.formatJSON(item, indent + 1);
                if (index < obj.length - 1) {
                    html += '<span class="json-comma">,</span>';
                }
                html += '\n';
            });
            html += spaces + '<span class="json-bracket">]</span>';
        } else if (typeof obj === 'object' && obj !== null) {
            html += '<span class="json-brace">{</span>\n';
            const keys = Object.keys(obj);
            keys.forEach((key, index) => {
                html += nextSpaces;
                html += `<span class="json-key">"${this.escapeHtml(key)}"</span>`;
                html += '<span class="json-colon">:</span> ';
                html += this.formatJSON(obj[key], indent + 1);
                if (index < keys.length - 1) {
                    html += '<span class="json-comma">,</span>';
                }
                html += '\n';
            });
            html += spaces + '<span class="json-brace">}</span>';
        } else if (typeof obj === 'string') {
            html += `<span class="json-string">"${this.escapeHtml(obj)}"</span>`;
        } else if (typeof obj === 'number') {
            html += `<span class="json-number">${obj}</span>`;
        } else if (typeof obj === 'boolean') {
            html += `<span class="json-boolean">${obj}</span>`;
        } else if (obj === null) {
            html += '<span class="json-null">null</span>';
        }

        return html;
    }

    async typeJSON(html) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'output-line json';
        outputDiv.innerHTML = html; // Render complete HTML with syntax highlighting
        outputDiv.style.opacity = '0';
        this.outputElement.appendChild(outputDiv);

        // Fade in effect instead of typing character-by-character
        let opacity = 0;
        while (opacity < 1) {
            opacity += 0.05;
            outputDiv.style.opacity = opacity.toString();
            await this.sleep(20);
        }
        outputDiv.style.opacity = '1';
        this.scrollToBottom();
    }

    addOutput(content, className = '') {
        const line = document.createElement('div');
        line.className = `output-line ${className}`;
        line.innerHTML = content;
        this.outputElement.appendChild(line);
        this.scrollToBottom();
    }

    showHelp() {
        const helpText = `
<span class="json-key">Available Commands:</span>

  <span class="json-string">cat [filename]</span>  - Display contents of a file
  <span class="json-string">help</span>            - Show this help message
  <span class="json-string">clear</span>           - Clear the terminal

<span class="json-key">Available Files:</span>

  profile.json    - Personal profile information
  work.json       - Work experience and skills
  interests.json  - Interests and hobbies
  contact.json    - Contact information
    `.trim();

        this.addOutput(helpText, 'help');
    }

    clearTerminal() {
        this.outputElement.innerHTML = '';
    }

    displayBannerSync() {
        const asciiArt = `▓█████  ██▀███   ██▓ ██ ▄█▀    ███▄ ▄███▓ ██ ▄█▀
▓█   ▀ ▓██ ▒ ██▒▓██▒ ██▄█▒    ▓██▒▀█▀ ██▒ ██▄█▒
▒███   ▓██ ░▄█ ▒▒██▒▓███▄░    ▓██    ▓██░▓███▄░
▒▓█  ▄ ▒██▀▀█▄  ░██░▓██ █▄    ▒██    ▒██ ▓██ █▄
░▒████▒░██▓ ▒██▒░██░▒██▒ █▄   ▒██▒   ░██▒▒██▒ █▄
░░ ▒░ ░░ ▒▓ ░▒▓░░▓  ▒ ▒▒ ▓▒   ░ ▒░   ░  ░▒ ▒▒ ▓▒
 ░ ░  ░  ░▒ ░ ▒░ ▒ ░░ ░▒ ▒░   ░  ░      ░░ ░▒ ▒░
   ░     ░░   ░  ▒ ░░ ░░ ░    ░      ░   ░ ░░ ░
   ░  ░   ░      ░  ░  ░             ░   ░  ░`;

        const bannerDiv = document.createElement('div');
        bannerDiv.className = 'ascii-banner';
        const pre = document.createElement('pre');
        pre.textContent = asciiArt;
        bannerDiv.appendChild(pre);
        this.outputElement.appendChild(bannerDiv);

        // Add spacing after banner
        this.addOutput('', '');
        this.scrollToBottom();
    }

    finishAnimation() {
        this.isAnimating = false;
        this.addOutput('', '');
        this.addOutput('Type <span class="json-string">help</span> for available commands.', 'hint');

        if (this.inputElement) {
            this.inputElement.focus();
        }
    }

    scrollToBottom() {
        const container = this.outputElement.parentElement;
        if (container) {
            container.scrollTop = container.scrollHeight;
        } else {
            window.scrollTo(0, document.body.scrollHeight);
        }
    }

    getTypingDelay() {
        // Random delay between 40-160ms for slower typing
        return 40 + Math.random() * 120;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize terminal when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Terminal();
    });
} else {
    new Terminal();
}
