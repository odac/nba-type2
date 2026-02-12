import { data } from '../data.js';

class Header extends HTMLElement {
    constructor() {
        super();
        this.innerHTML = `
            <header class="header">
                <h1>NexusRM Corporate Command Center</h1>
                <input type="text" class="search-bar" placeholder="Search leads...">
            </header>
        `;

        const searchInput = this.querySelector('.search-bar');
        searchInput.addEventListener('input', (e) => {
            const event = new CustomEvent('search', { detail: e.target.value });
            document.dispatchEvent(event);
        });
    }
}

customElements.define('app-header', Header);
