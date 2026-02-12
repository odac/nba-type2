import { data } from '../data.js';

class LeadNavigator extends HTMLElement {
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
                    overflow-y: auto;
                }
                .lead {
                    padding: 1rem;
                    border-bottom: 1px solid var(--terminal-border);
                    cursor: pointer;
                }
                .lead:hover {
                    background-color: var(--terminal-bg);
                }
                .lead.active {
                    background-color: var(--terminal-accent);
                    color: var(--terminal-bg);
                }
            </style>
            <div id="lead-list"></div>
        `;

        this.leads = data;
        this.renderLeads();

        document.addEventListener('search', (e) => {
            const searchTerm = e.detail.toLowerCase();
            this.leads = data.filter(lead => lead.companyName.toLowerCase().includes(searchTerm));
            this.renderLeads();
        });
    }

    renderLeads() {
        const leadList = this.shadowRoot.getElementById('lead-list');
        leadList.innerHTML = '';
        this.leads.forEach(lead => {
            const leadEl = document.createElement('div');
            leadEl.classList.add('lead');
            leadEl.innerHTML = `
                <h3>${lead.companyName}</h3>
                <p>Propensity to Buy: ${lead.leadScore}</p>
            `;
            leadEl.addEventListener('click', () => {
                const event = new CustomEvent('leadSelected', { 
                    bubbles: true, 
                    composed: true, 
                    detail: { lead } 
                });
                this.dispatchEvent(event);
                
                this.shadowRoot.querySelectorAll('.lead').forEach(el => el.classList.remove('active'));
                leadEl.classList.add('active');
            });
            leadList.appendChild(leadEl);
        });
    }
}

customElements.define('lead-navigator', LeadNavigator);
