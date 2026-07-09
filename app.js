// Initialize PDF.js worker
if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
}

// Legal Dictionary for Tooltips
const LEGAL_GLOSSARY = {
    'arbitration': 'A private dispute resolution process outside of court, where a private arbitrator makes a binding decision.',
    'indemnify': 'An agreement to pay for the legal costs, damages, or losses that the other party suffers.',
    'indemnification': 'An agreement to pay for the legal costs, damages, or losses that the other party suffers.',
    'liability': 'Legal financial responsibility for damages, losses, or injuries caused to another party.',
    'unilateral': 'An action or decision taken by only one party, without needing the agreement of the other.',
    'perpetual': 'Lasting forever; a right or license that never expires and cannot be revoked.',
    'sublicensable': 'The right to give a third party permission to use the rights you have been granted.',
    'governing law': 'The specific state or country\'s laws that will be used to interpret this contract.',
    'jurisdiction': 'The specific court system or geographic location where any legal disputes must be filed.',
    'liquidated damages': 'A pre-agreed set amount of money one party must pay if they break the contract.',
    'severability': 'A clause stating that if one part of the contract is ruled illegal, the rest of the agreement remains in force.',
    'class action': 'A lawsuit where a group of people collectively bring a claim to court.'
};

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const checkHealthBtn = document.getElementById('checkHealthBtn');
    const connectionStatus = document.getElementById('connectionStatus');
    const settingsBtn = document.getElementById('settingsBtn');
    const closeSettingsBtn = document.getElementById('closeSettingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    
    const samplePillBtns = document.querySelectorAll('.sample-pill-btn');
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const contractText = document.getElementById('contractText');
    const clearBtn = document.getElementById('clearBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');

    // Dashboard Elements
    const analysisDashboard = document.getElementById('analysisDashboard');
    const examplePreviewDashboard = document.getElementById('examplePreviewDashboard');
    const docTypeTag = document.getElementById('docTypeTag');
    const docTitle = document.getElementById('docTitle');
    const overallRiskLabel = document.getElementById('overallRiskLabel');
    const overallRiskBadge = document.getElementById('overallRiskBadge');
    const gaugeValue = document.getElementById('gaugeValue');
    const riskScorePercent = document.getElementById('riskScorePercent');
    const highRiskCount = document.getElementById('highRiskCount');
    const medRiskCount = document.getElementById('medRiskCount');
    const obligationsCount = document.getElementById('obligationsCount');
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    const plainSummaryText = document.getElementById('plainSummaryText');
    const yourObligationsList = document.getElementById('yourObligationsList');
    const theirObligationsList = document.getElementById('theirObligationsList');
    const redFlagsList = document.getElementById('redFlagsList');
    const questionsList = document.getElementById('questionsList');
    
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================
       API Proxy & Settings Functions
       ========================================== */
    // Toggle Modal
    settingsBtn.addEventListener('click', () => {
        settingsModal.classList.remove('hidden');
        checkServerHealth();
    });

    closeSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('hidden');
    });

    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.add('hidden');
        }
    });

    // Check Server-Side Health Status
    checkHealthBtn.addEventListener('click', () => {
        checkServerHealth();
    });

    async function checkServerHealth() {
        showStatus('Checking server connection...', 'info');
        checkHealthBtn.disabled = true;

        try {
            const response = await fetch('/api/health');
            const data = await response.json();
            
            if (response.ok && data.status === 'healthy') {
                showStatus('Connected securely to backend (Gemini API operational).', 'success');
            } else {
                showStatus(`Connection failed: ${data.message || 'Unknown server error'}`, 'error');
            }
        } catch (err) {
            console.error('[HEALTH CHECK ERROR DETAILS]', err);
            if (window.location.protocol === 'file:') {
                showStatus('Connection failed: file:// protocol in use. Access http://localhost:3000.', 'error');
            } else {
                showStatus(`Cannot connect to server: Check server status.`, 'error');
            }
        } finally {
            checkHealthBtn.disabled = false;
        }
    }

    function showStatus(message, type) {
        connectionStatus.className = `connection-status ${type}`;
        const text = connectionStatus.querySelector('.status-text');
        
        if (text) {
            text.textContent = message;
        }
    }

    /* ==========================================
       File Import & Parsing
       ========================================== */
    // Trigger file dialog
    dropZone.addEventListener('click', () => fileInput.click());

    // Drag events
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('dragover');
        }, false);
    });

    // File drop handling
    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // File input handling
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    async function handleFile(file) {
        const type = file.name.split('.').pop().toLowerCase();
        
        if (type === 'txt') {
            const reader = new FileReader();
            reader.onload = (e) => {
                contractText.value = e.target.result;
                clearActivePills();
            };
            reader.readAsText(file);
        } else if (type === 'pdf') {
            try {
                showDropzoneLoading(true);
                const arrayBuffer = await file.arrayBuffer();
                const text = await extractTextFromPDF(arrayBuffer);
                contractText.value = text;
                clearActivePills();
            } catch (err) {
                alert(`Failed to parse PDF: ${err.message}`);
            } finally {
                showDropzoneLoading(false);
            }
        } else {
            alert('Unsupported file type. Please upload a .pdf or .txt file.');
        }
    }

    function showDropzoneLoading(isLoading) {
        if (isLoading) {
            dropZone.querySelector('.drop-zone-content').innerHTML = `
                <div class="spinner"></div>
                <p class="drop-text-primary" style="margin-top: 10px;">Reading document...</p>
                <p class="drop-text-secondary">Extracting text layers</p>
            `;
        } else {
            dropZone.querySelector('.drop-zone-content').innerHTML = `
                <i data-lucide="inbox" class="drop-icon"></i>
                <p class="drop-text-primary">Drag and drop your PDF or TXT file</p>
                <p class="drop-text-secondary">or click to browse from your computer</p>
            `;
            lucide.createIcons();
        }
    }

    async function extractTextFromPDF(arrayBuffer) {
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n';
        }
        return fullText.trim();
    }

    // Clear Active Sample Pill states
    function clearActivePills() {
        samplePillBtns.forEach(b => b.classList.remove('active'));
    }

    // Sample Selector Change via Pill Buttons
    samplePillBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            clearActivePills();
            btn.classList.add('active');
            
            const value = btn.getAttribute('data-sample');
            if (value && SAMPLES[value]) {
                contractText.value = SAMPLES[value].text;
                renderAnalysisResult(SAMPLES[value]);
            }
        });
    });

    // Clear Button — hide real results, restore mock preview
    clearBtn.addEventListener('click', () => {
        contractText.value = '';
        clearActivePills();
        swapDashboard('mock');
    });

    /* ==========================================
       Tabs & Navigation
       ========================================== */
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    /* ==========================================
       Analysis Execution (Live API or Validation)
       ========================================== */
    analyzeBtn.addEventListener('click', async () => {
        const text = contractText.value.trim();
        if (text.length < 100) {
            alert('Please paste an agreement with at least 100 characters to analyze.');
            return;
        }

        setLoadingState(true);

        try {
            const result = await analyzeContractWithGemini(text);
            renderAnalysisResult(result);
        } catch (err) {
            console.error('[ANALYSIS ERROR DETAILS]', err);
            
            // File protocol check
            if (window.location.protocol === 'file:') {
                alert(`Analysis failed: File Protocol Restriction\n\nConcordia cannot make API requests when opened directly from a local file (file://). Relative API routes require a running backend server.\n\nPlease run "npm start" in your terminal and open http://localhost:3000 in your browser.`);
            }
            // Timeout / abort
            else if (err.name === 'AbortError') {
                alert(`Analysis timed out.\n\nThe AI model took too long to respond. This can happen with very long documents. Please try again, or shorten the agreement text.`);
            }
            // Network connection check (Failed to fetch)
            else if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
                alert(`Analysis failed: Connection Error\n\nCould not connect to the Concordia backend server. Please verify that:\n1. Your local backend is running (run "npm start" in your console).\n2. You are accessing the application via http://localhost:3000 (not via local file folders).`);
            } 
            // Generic server or API errors
            else {
                alert(`Analysis failed: ${err.message}`);
            }
        } finally {
            setLoadingState(false);
        }
    });

    let progressInterval;

    function setLoadingState(isLoading) {
        const progressBarContainer = document.getElementById('analysisProgressBarContainer');
        const progressBar = document.getElementById('analysisProgressBar');

        if (isLoading) {
            analyzeBtn.disabled = true;
            analyzeBtn.innerHTML = `<span>Analyzing...</span>`;
            
            // Show and animate progress bar
            progressBarContainer.classList.remove('hidden');
            progressBar.style.width = '0%';
            
            let width = 0;
            if (progressInterval) clearInterval(progressInterval);
            
            // Animate to 90%
            progressInterval = setInterval(() => {
                if (width < 90) {
                    width += Math.random() * 5 + 1;
                    if (width > 90) width = 90;
                    progressBar.style.width = `${width}%`;
                }
            }, 300);

            // Dim whichever panel is currently visible
            const visiblePanel = analysisDashboard.classList.contains('hidden')
                ? examplePreviewDashboard
                : analysisDashboard;
            visiblePanel.style.opacity = '0.5';
            visiblePanel.style.pointerEvents = 'none';
            visiblePanel._dimmed = true; // track which panel we dimmed
        } else {
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = `<span>Analyze Agreement</span>`;
            
            if (progressInterval) clearInterval(progressInterval);
            progressBar.style.width = '100%';
            
            // Hide progress bar after 400ms
            setTimeout(() => {
                progressBarContainer.classList.add('hidden');
                progressBar.style.width = '0%';
            }, 400);

            // Un-dim whichever panel was dimmed
            [examplePreviewDashboard, analysisDashboard].forEach(panel => {
                panel.style.opacity = '';
                panel.style.pointerEvents = '';
            });
            lucide.createIcons();
        }
    }

    async function analyzeContractWithGemini(text) {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text })
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `Server returned error status ${response.status}`);
        }

        return await response.json();
    }

    /* ==========================================
       Dashboard Swap Helper
       ========================================== */

    /**
     * Swaps between the static mock preview and the live results panel.
     * @param {'mock'|'results'} target
     */
    function swapDashboard(target) {
        if (target === 'results') {
            // Fade out mock, show real
            examplePreviewDashboard.classList.add('fading-out');
            setTimeout(() => {
                examplePreviewDashboard.classList.add('hidden');
                examplePreviewDashboard.classList.remove('fading-out');
                analysisDashboard.classList.remove('hidden');
                analysisDashboard.classList.add('fade-in');
            }, 220);
        } else {
            // Hide real results, restore mock
            analysisDashboard.classList.add('hidden');
            analysisDashboard.classList.remove('fade-in');
            examplePreviewDashboard.classList.remove('hidden');
            examplePreviewDashboard.classList.add('fade-in');
            // Remove fade-in class after animation completes so it can re-trigger
            setTimeout(() => examplePreviewDashboard.classList.remove('fade-in'), 350);
        }
    }

    /* ==========================================
       Dashboard Rendering & Highlighting
       ========================================== */
    function renderAnalysisResult(data) {
        // Swap from mock preview to live results panel
        swapDashboard('results');

        // Set metadata
        docTypeTag.textContent = data.docType || "AGREEMENT";
        docTitle.textContent = data.title || "Analysis Results";
        
        // Risk badge (inline colored dot + text)
        overallRiskLabel.textContent = `${data.riskLevel} Risk`;
        overallRiskBadge.className = `risk-badge-inline ${data.riskLevel.toLowerCase()}`;

        // Circular Gauge Animation
        animateGauge(data.riskScore, data.riskLevel);

        // Counts counts
        let highCount = 0;
        let medCount = 0;
        
        if (data.redFlags) {
            data.redFlags.forEach(f => {
                if (f.severity.toLowerCase() === 'high') highCount++;
                else if (f.severity.toLowerCase() === 'medium') medCount++;
            });
        }
        
        highRiskCount.textContent = highCount;
        medRiskCount.textContent = medCount;
        obligationsCount.textContent = (data.yourObligations?.length || 0) + (data.theirObligations?.length || 0);

        // Render 1. Summary with legal terminology tooltips
        plainSummaryText.innerHTML = injectLegalTooltips(data.summary);

        // Render 2. Obligations
        renderObligations(data.yourObligations, yourObligationsList);
        renderObligations(data.theirObligations, theirObligationsList);

        // Render 3. Red Flags
        renderRedFlags(data.redFlags);

        // Render 4. Questions
        renderQuestions(data.questions);

        // Redraw Icons
        lucide.createIcons();

        // Scroll to results on mobile devices
        if (window.innerWidth <= 900) {
            setTimeout(() => {
                analysisDashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300); // wait for swap animation
        }
    }

    function animateGauge(score, level) {
        // Circular Gauge configurations
        const maxOffset = 125.6;
        const offset = maxOffset - (score / 100) * maxOffset;
        
        // Apply offset
        gaugeValue.setAttribute('stroke-dashoffset', offset);
        gaugeValue.className.baseVal = `gauge-val color-${level.toLowerCase()}`;
        
        // Animate counter text (only numeric score, no % sign)
        let currentPercent = 0;
        const interval = setInterval(() => {
            if (currentPercent >= score) {
                riskScorePercent.textContent = score;
                clearInterval(interval);
            } else {
                currentPercent += 2;
                if (currentPercent > score) currentPercent = score;
                riskScorePercent.textContent = currentPercent;
            }
        }, 15);
    }

    function injectLegalTooltips(text) {
        if (!text) return "";
        let highlighted = text;
        
        // Loop through keys and replace occurrences with tooltip wrappers
        Object.keys(LEGAL_GLOSSARY).forEach(term => {
            const regex = new RegExp(`\\b(${term}s?)\\b`, 'gi');
            highlighted = highlighted.replace(regex, `<span class="legal-term" data-tooltip="${LEGAL_GLOSSARY[term]}">$1</span>`);
        });

        return highlighted;
    }

    function renderObligations(items, listContainer) {
        listContainer.innerHTML = '';
        if (!items || items.length === 0) {
            listContainer.innerHTML = '<li class="obligation-item">No specific obligations identified.</li>';
            return;
        }

        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'obligation-item';
            
            li.innerHTML = `
                <input type="checkbox" id="${listContainer.id}_chk_${index}" class="obligation-checkbox">
                <label for="${listContainer.id}_chk_${index}" class="obligation-text">${item}</label>
            `;
            
            // Add click listener to strike through
            const checkbox = li.querySelector('.obligation-checkbox');
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    li.classList.add('completed');
                } else {
                    li.classList.remove('completed');
                }
            });

            listContainer.appendChild(li);
        });
    }

    function renderRedFlags(flags) {
        redFlagsList.innerHTML = '';
        if (!flags || flags.length === 0) {
            redFlagsList.innerHTML = `
                <div class="card" style="padding: 1.5rem; text-align: center; border-color: var(--color-success);">
                    <p style="color: var(--color-success); font-weight: 600;">No red flags identified. This contract looks well-balanced!</p>
                </div>
            `;
            return;
        }

        flags.forEach(flag => {
            const card = document.createElement('div');
            card.className = `flag-card ${flag.severity.toLowerCase()}`;
            card.setAttribute('data-severity', flag.severity.toLowerCase());
            
            card.innerHTML = `
                <div class="flag-header">
                    <div class="flag-title-area">
                        <span class="badge">${flag.severity} Risk</span>
                        <h4>${flag.title}</h4>
                    </div>
                    <i data-lucide="chevron-down" class="chevron-icon"></i>
                </div>
                <div class="flag-body">
                    <div class="flag-quote">
                        ${flag.quote}
                    </div>
                    <div class="flag-explanation">
                        <h5>Why it matters</h5>
                        <p>${flag.reason}</p>
                    </div>
                </div>
            `;

            // Toggle Expand
            card.querySelector('.flag-header').addEventListener('click', () => {
                card.classList.toggle('expanded');
            });

            redFlagsList.appendChild(card);
        });
    }

    // Red flag filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            const flagCards = redFlagsList.querySelectorAll('.flag-card');
            
            flagCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-severity') === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    function renderQuestions(questions) {
        questionsList.innerHTML = '';
        if (!questions || questions.length === 0) {
            questionsList.innerHTML = '<li>No specific questions recommended.</li>';
            return;
        }

        questions.forEach(q => {
            const li = document.createElement('li');
            li.className = 'question-item';
            
            li.innerHTML = `
                <div class="question-content">
                    <span class="question-text">"${q.text}"</span>
                    <span class="question-target">Ask: ${q.target}</span>
                </div>
            `;

            // Copy to clipboard click handler with small inline "Copied!" badge
            li.addEventListener('click', () => {
                navigator.clipboard.writeText(q.text).then(() => {
                    const existing = questionsList.querySelectorAll('.copied-badge');
                    existing.forEach(b => b.remove());
                    
                    const copied = document.createElement('span');
                    copied.className = 'copied-badge';
                    copied.textContent = 'Copied!';
                    li.querySelector('.question-content').appendChild(copied);
                    
                    setTimeout(() => {
                        copied.remove();
                    }, 1500);
                }).catch(err => {
                    console.error('Failed to copy text: ', err);
                });
            });

            questionsList.appendChild(li);
        });
    }
});
