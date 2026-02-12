class Client360 extends HTMLElement {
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
                }
                .chart-container {
                    height: 300px;
                }
            </style>
            <div id="client-data">
                <h2>Select a lead to see details</h2>
            </div>
        `;
    }

    setLeadData(lead) {
        this.shadowRoot.getElementById('client-data').innerHTML = `
            <h2>${lead.companyName}</h2>
            <p>Industry: ${lead.industry}</p>
            <div class="chart-container">
                <canvas id="revenueChart"></canvas>
            </div>
            <p>News: ${lead.newsSnippet}</p>
        `;

        this.renderChart(lead.revenueData);
    }

    renderChart(revenueData) {
        const ctx = this.shadowRoot.getElementById('revenueChart').getContext('2d');
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: revenueData.map(d => d.year),
                datasets: [{
                    label: 'Revenue (in millions)',
                    data: revenueData.map(d => d.amount),
                    backgroundColor: 'rgba(16, 185, 129, 0.2)',
                    borderColor: 'rgba(16, 185, 129, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                },
                maintainAspectRatio: false
            }
        });
    }
}

customElements.define('client-360', Client360);
