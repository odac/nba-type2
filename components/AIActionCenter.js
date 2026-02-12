class AIActionCenter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background-color: var(--terminal-card);
                    border: 1px solid var(--terminal-border);
                    border-radius: 8px;
                    padding: 1.5rem;
                    backdrop-filter: blur(10px);
                }
                button {
                    background-color: var(--terminal-accent);
                    color: var(--terminal-bg);
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                }
                #pitch {
                    width: 100%;
                    height: 200px;
                    background-color: var(--terminal-bg);
                    border: 1px solid var(--terminal-border);
                    color: var(--terminal-text-main);
                    margin-top: 1rem;
                }
            </style>
            <div id="ai-center">
                <h2>AI Action Center</h2>
                <button id="generate-action">Generate Next Best Action</button>
                <div id="recommendation" style="display:none;">
                    <h3>Strategic Recommendation</h3>
                    <p id="product"></p>
                    <h4>Why Now?</h4>
                    <p id="reasoning"></p>
                    <h4>Ready-to-Use Pitch</h4>
                    <textarea id="pitch"></textarea>
                    <button id="copy-pitch">Copy to Clipboard</button>
                </div>
            </div>
        `;

        this.shadowRoot.getElementById('generate-action').addEventListener('click', () => {
            this.generateAction();
        });

        this.shadowRoot.getElementById('copy-pitch').addEventListener('click', () => {
            const pitchText = this.shadowRoot.getElementById('pitch');
            pitchText.select();
            document.execCommand('copy');
        });
    }

    setLeadData(lead) {
        this.lead = lead;
        this.shadowRoot.getElementById('recommendation').style.display = 'none';
        this.shadowRoot.getElementById('generate-action').style.display = 'block';
    }

    generateAction() {
        if (!this.lead) return;

        this.shadowRoot.getElementById('generate-action').style.display = 'none';
        const recommendationDiv = this.shadowRoot.getElementById('recommendation');
        recommendationDiv.style.display = 'block';

        const { nextBestAction } = this.lead;
        this.shadowRoot.getElementById('product').textContent = nextBestAction.product;
        this.shadowRoot.getElementById('reasoning').textContent = nextBestAction.reasoning;
        this.shadowRoot.getElementById('pitch').value = nextBestAction.pitch;
    }
}

customElements.define('ai-action-center', AIActionCenter);
