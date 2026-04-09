// OpenViking Demo - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation
    initNavigation();
    
    // Initialize file explorer
    initFileExplorer();
    
    // Initialize retrieval flow animation
    initRetrievalFlow();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize token chart
    initTokenChart();
    
    // Initialize trace visualization
    initTraceVisualization();
    
    // Animate stats on load
    animateStats();
});

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = item.dataset.section;
            
            // Update nav active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show corresponding section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// File Explorer
function initFileExplorer() {
    const treeNodes = document.querySelectorAll('.tree-node');
    const pathInput = document.querySelector('.path-input');
    const previewPath = document.querySelector('.preview-path');
    const previewContent = document.querySelector('.preview-content');
    
    treeNodes.forEach(node => {
        const nodeContent = node.querySelector(':scope > .node-content');
        
        nodeContent.addEventListener('click', () => {
            const path = node.dataset.path;
            
            // Toggle expansion for folders
            if (node.querySelector('.tree-children')) {
                node.classList.toggle('expanded');
            }
            
            // Update path input
            pathInput.value = path;
            previewPath.textContent = path;
            
            // Show preview content
            showPreview(path, previewContent);
            
            // Highlight selected
            treeNodes.forEach(n => n.querySelector('.node-content').classList.remove('selected'));
            nodeContent.classList.add('selected');
        });
    });
}

function showPreview(path, container) {
    const previews = {
        'viking://': {
            type: 'directory',
            content: 'Root directory containing resources, user, and agent contexts.'
        },
        'viking://resources': {
            type: 'directory',
            content: 'Resource storage: documents, code, data files.\nTotal items: 847\nLast updated: 2 hours ago'
        },
        'viking://resources/docs': {
            type: 'directory',
            content: 'Documentation files (.md, .txt, .pdf)\nItems: 234\nSize: 45.2 MB'
        },
        'viking://resources/code': {
            type: 'directory',
            content: 'Source code and scripts\nItems: 412\nLanguages: Python, Go, TypeScript'
        },
        'viking://user': {
            type: 'directory',
            content: 'User context data\nItems: 562\nIncludes: memories, preferences, sessions'
        },
        'viking://user/memories': {
            type: 'directory',
            content: 'Long-term memory storage\nItems: 234\nFormat: JSON + embeddings'
        },
        'viking://agent': {
            type: 'directory',
            content: 'Agent configuration and tools\nItems: 324\nSkills: 156 | Tools: 89'
        }
    };
    
    const preview = previews[path] || {
        type: 'unknown',
        content: `Path: ${path}\nNo preview available`
    };
    
    container.innerHTML = `
        <div class="preview-type" style="margin-bottom: 12px; color: var(--accent-orange); font-size: 12px; text-transform: uppercase;">
            ${preview.type}
        </div>
        <pre style="white-space: pre-wrap; font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--text-secondary); margin: 0;">
${preview.content}
        </pre>
    `;
}

// Retrieval Flow Animation
function initRetrievalFlow() {
    const startBtn = document.getElementById('start-retrieval');
    const flowSteps = document.querySelectorAll('.flow-step');
    const resultsContainer = document.getElementById('retrieval-results');
    
    if (!startBtn) return;
    
    startBtn.addEventListener('click', () => {
        // Reset
        flowSteps.forEach(step => {
            step.classList.remove('active', 'completed');
            step.querySelector('.step-result').classList.add('hidden');
        });
        resultsContainer.classList.add('hidden');
        
        // Animate through steps
        animateRetrievalSteps(flowSteps, resultsContainer);
    });
}

function animateRetrievalSteps(steps, resultsContainer) {
    let currentStep = 0;
    
    function nextStep() {
        if (currentStep > 0) {
            steps[currentStep - 1].classList.remove('active');
            steps[currentStep - 1].classList.add('completed');
            steps[currentStep - 1].querySelector('.step-result').classList.remove('hidden');
        }
        
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            currentStep++;
            setTimeout(nextStep, 800);
        } else {
            // Show results
            setTimeout(() => {
                resultsContainer.classList.remove('hidden');
            }, 500);
        }
    }
    
    nextStep();
}

// Search
function initSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const modeBtns = document.querySelectorAll('.mode-btn');
    const resultsContainer = document.getElementById('search-results');
    
    // Mode toggle
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Search action
    searchBtn.addEventListener('click', () => performSearch(searchInput.value, resultsContainer));
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch(searchInput.value, resultsContainer);
    });
}

function performSearch(query, container) {
    if (!query.trim()) return;
    
    const resultsContent = container.querySelector('.results-content');
    const resultsCount = container.querySelector('.results-count');
    const resultsTime = container.querySelector('.results-time');
    
    // Simulate search
    const startTime = Date.now();
    
    // Mock results
    const mockResults = [
        {
            path: 'viking://resources/code/auth/oauth2.py',
            snippet: 'def authenticate_user(credentials: OAuth2Credentials) -> Token: ...',
            score: 0.94
        },
        {
            path: 'viking://resources/docs/api/security.md',
            snippet: '# API Authentication\n\nThis document describes the authentication flow...',
            score: 0.89
        },
        {
            path: 'viking://user/memories/2024-04-09.json',
            snippet: '{"type": "preference", "content": "User prefers OAuth2 authentication"}',
            score: 0.82
        },
        {
            path: 'viking://agent/skills/security-scanner.py',
            snippet: 'class SecurityScanner:\n    """Scans code for security vulnerabilities"""',
            score: 0.76
        }
    ];
    
    const elapsed = Date.now() - startTime + Math.floor(Math.random() * 100) + 50;
    
    resultsCount.textContent = `${mockResults.length} results`;
    resultsTime.textContent = `${elapsed}ms`;
    
    resultsContent.innerHTML = mockResults.map((result, index) => `
        <div class="result-item" style="display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 16px; background: var(--bg-tertiary); border-radius: 8px; cursor: pointer; transition: all 0.15s ease;" onmouseover="this.style.background='var(--bg-hover)'" onmouseout="this.style.background='var(--bg-tertiary)'">
            <div style="display: flex; justify-content: space-between; width: 100%; align-items: center;">
                <span style="font-family: 'JetBrains Mono', monospace; font-size: 13px; color: var(--accent-orange);">${result.path}</span>
                <span style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--accent-green);">${result.score}</span>
            </div>
            <pre style="margin: 0; font-size: 12px; color: var(--text-secondary); white-space: pre-wrap; font-family: 'JetBrains Mono', monospace;">${result.snippet}</pre>
        </div>
    `).join('');
}

// Token Chart (Simple Canvas Chart)
function initTokenChart() {
    const canvas = document.getElementById('tokenChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
    
    // Data points
    const traditionalData = [128, 128, 128, 128, 128, 128, 128];
    const vikingData = [8, 12, 11, 15, 10, 13, 11];
    const labels = ['Session 1', 'Session 2', 'Session 3', 'Session 4', 'Session 5', 'Session 6', 'Session 7'];
    
    drawLineChart(ctx, canvas, traditionalData, vikingData, labels);
}

function drawLineChart(ctx, canvas, data1, data2, labels) {
    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    // Clear
    ctx.clearRect(0, 0, width, height);
    
    // Grid lines
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Y-axis labels
    ctx.fillStyle = '#6e7681';
    ctx.font = '11px JetBrains Mono';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = 128 - (128 / 5) * i;
        const y = padding + (chartHeight / 5) * i;
        ctx.fillText(value + 'K', padding - 10, y + 4);
    }
    
    // X-axis labels
    ctx.textAlign = 'center';
    const stepX = chartWidth / (labels.length - 1);
    labels.forEach((label, i) => {
        ctx.fillText(label, padding + stepX * i, height - 15);
    });
    
    // Draw traditional line
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    data1.forEach((val, i) => {
        const x = padding + stepX * i;
        const y = padding + chartHeight - (val / 128) * chartHeight;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw viking line
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    data2.forEach((val, i) => {
        const x = padding + stepX * i;
        const y = padding + chartHeight - (val / 128) * chartHeight;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();
    
    // Draw points
    data1.forEach((val, i) => {
        const x = padding + stepX * i;
        const y = padding + chartHeight - (val / 128) * chartHeight;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    data2.forEach((val, i) => {
        const x = padding + stepX * i;
        const y = padding + chartHeight - (val / 128) * chartHeight;
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Legend
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(width - 180, 20, 12, 12);
    ctx.fillStyle = '#e6edf3';
    ctx.font = '12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('Traditional', width - 162, 30);
    
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(width - 180, 40, 12, 12);
    ctx.fillStyle = '#e6edf3';
    ctx.fillText('OpenViking', width - 162, 50);
}

// Trace Visualization
function initTraceVisualization() {
    const traceNodes = document.querySelectorAll('.trace-node');
    const replayBtn = document.getElementById('replay-trace');
    
    // Toggle expansion
    traceNodes.forEach(node => {
        const nodeRow = node.querySelector('.node-row');
        nodeRow.addEventListener('click', () => {
            if (node.querySelector('.trace-children')) {
                node.classList.toggle('expanded');
            }
        });
    });
    
    // Replay animation
    if (replayBtn) {
        replayBtn.addEventListener('click', () => {
            replayTrace(traceNodes);
        });
    }
}

function replayTrace(nodes) {
    // Reset
    nodes.forEach(node => {
        node.classList.remove('expanded', 'highlighted');
        node.style.opacity = '0.3';
    });
    
    // Animate path
    const path = [0, 1, 2, 3, 4]; // Indices of highlighted nodes
    let current = 0;
    
    function highlightNext() {
        if (current > 0) {
            const prevNode = nodes[path[current - 1]];
            if (prevNode) prevNode.style.opacity = '1';
        }
        
        if (current < path.length) {
            const node = nodes[path[current]];
            if (node) {
                node.style.opacity = '1';
                node.classList.add('expanded', 'highlighted');
            }
            current++;
            setTimeout(highlightNext, 400);
        }
    }
    
    highlightNext();
}

// Animate Stats
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    statValues.forEach(stat => {
        const finalValue = stat.textContent;
        stat.textContent = '0';
        
        // Animate number
        let current = 0;
        const target = parseInt(finalValue.replace(/[^0-9]/g, ''));
        const suffix = finalValue.replace(/[0-9,]/g, '');
        const duration = 1000;
        const steps = 30;
        const increment = target / steps;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = finalValue;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString() + suffix;
            }
        }, duration / steps);
    });
}

// Utility Functions
function formatNumber(num) {
    return num.toLocaleString();
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Resize handler for chart
window.addEventListener('resize', () => {
    const canvas = document.getElementById('tokenChart');
    if (canvas) {
        const container = canvas.parentElement;
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        initTokenChart();
    }
});
