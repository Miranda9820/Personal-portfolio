/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- DOM Elements ---
const projectsContainer = document.getElementById('projects-container') as HTMLElement;
const skillsContainer = document.getElementById('skills-container') as HTMLElement;
const contactContainer = document.getElementById('contact-container') as HTMLElement;
const certificatesContainer = document.getElementById('certificates-container') as HTMLElement;

// --- Types ---
type PortfolioItem = {
    label: string;
    description: string;
    url?: string;
};

type Certificate = {
    label: string;
    issuer: string;
    url: string;
};

type ContactDetail = {
    type: string;
    detail: string;
    url: string;
    svgIcon: string;
};

// --- State and Constants ---
const portfolioItems: PortfolioItem[] = [
    {
        label: '🐍 Python Scripting',
        description: 'Generate functional Python code to perform tasks like web scraping.',
        url: 'https://sentimental-analysis-miranda.streamlit.app/'
    },
    {
        label: '📖 Novel content generator',
        description: 'Generate creative and engaging content for your next novel.',
        url: 'https://content-creator-six.vercel.app/'
    },
    {
        label: '💡 Business Strategy',
        description: 'Brainstorm and outline business ideas and strategies in seconds.',
        url: 'https://ai-fundamental-chatbot.vercel.app/'
    },
];

const skills = [
    'Microsoft (Excel, Word, PowerPoint, Outlook)',
    'Networking (TCP/IP, DNS, DHCP, network architecture)',
    'Hardware (Network configuration, troubleshooting)',
];

const contactDetails: ContactDetail[] = [
    {
        type: 'Email',
        detail: 'miranda98gentsana@gmail.com',
        url: 'mailto:miranda98gentsana@gmail.com',
        svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"></path></svg>`
    },
    {
        type: 'LinkedIn',
        detail: 'Miranda Gentsana',
        url: 'https://www.linkedin.com/in/miranda-gentsana-6b4a071bb',
        svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>`
    },
    {
        type: 'GitHub',
        detail: 'Miranda9820',
        url: 'https://github.com/Miranda9820',
        svgIcon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>`
    }
];

const certificates: Certificate[] = [
    {
        label: 'Artificial Intelligence on Microsoft Azure',
        issuer: 'Coursera | Google',
        url: 'https://capeitinitiative-my.sharepoint.com/:b:/g/personal/sinazo_gentsana_capaciti_org_za/EdQBR5YlW3ZHmFeJc7MRpqYB_jf1eJgnrZqV9GRYA_nXMA?e=0tWNe6'
    },
    {
        label: 'AI For Everyone',
        issuer: 'Coursera | deeplearning.ai',
        url: 'https://capeitinitiative-my.sharepoint.com/:b:/g/personal/sinazo_gentsana_capaciti_org_za/EcZigiEYrrpKjrQWkE75JMYBMBYnxjWvlP7K4hMNbYwOXA?e=NffXh2'
    },
    {
        label: 'Python for Data Science, AI & Development',
        issuer: 'Coursera | IBM',
        url: 'https://capeitinitiative-my.sharepoint.com/:b:/g/personal/sinazo_gentsana_capaciti_org_za/Ef-AxqDInzxHsaaR3lIXGMEBR_nbLI-uG2Do93eCwKxwSw?e=ctgMOz'
    },
];

// --- Render Functions ---
function renderPortfolioItems(container: HTMLElement, items: PortfolioItem[]) {
    container.innerHTML = items.map(item => `
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="project-card">
            <div class="card-content">
                <h3>${item.label}</h3>
                <p>${item.description}</p>
            </div>
            <div class="card-action">
                <span class="btn">View Project</span>
            </div>
        </a>
    `).join('');
}

function renderSkills(container: HTMLElement, skills: string[]) {
    container.innerHTML = skills.map(skill => `
        <div class="skill-card">${skill}</div>
    `).join('');
}

function renderContactDetails(container: HTMLElement, details: ContactDetail[]) {
    container.innerHTML = details.map(detail => `
        <a href="${detail.url}" class="contact-card" target="_blank" rel="noopener noreferrer" aria-label="${detail.type}">
            ${detail.svgIcon}
            <span class="contact-card-title">${detail.type}</span>
            <span class="contact-card-detail">${detail.detail}</span>
        </a>
    `).join('');
}

function renderCertificates(container: HTMLElement, certificates: Certificate[]) {
    container.innerHTML = certificates.map(cert => `
        <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="certificate-card">
            <div class="card-content">
                <h3>${cert.label}</h3>
                <p>Issuer: ${cert.issuer}</p>
            </div>
            <div class="card-action">
                <span class="btn">View Certificate</span>
            </div>
        </a>
    `).join('');
}

// --- Initial Render ---
if (projectsContainer) {
    renderPortfolioItems(projectsContainer, portfolioItems);
}
if (skillsContainer) {
    renderSkills(skillsContainer, skills);
}
if (contactContainer) {
    renderContactDetails(contactContainer, contactDetails);
}
if (certificatesContainer) {
    renderCertificates(certificatesContainer, certificates);
}
