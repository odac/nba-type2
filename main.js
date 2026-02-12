import './components/Header.js';
import './components/LeadNavigator.js';
import './components/Client360.js';
import './components/AIActionCenter.js';

const eventBus = new EventTarget();

document.addEventListener('DOMContentLoaded', () => {
    const leadNavigator = document.querySelector('lead-navigator');
    const client360 = document.querySelector('client-360');
    const aiActionCenter = document.querySelector('ai-action-center');

    leadNavigator.addEventListener('leadSelected', (e) => {
        const { lead } = e.detail;
        client360.setLeadData(lead);
        aiActionCenter.setLeadData(lead);
    });
});
