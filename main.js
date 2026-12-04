document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const viewContainer = document.getElementById('view-container');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-btn');

    // Agent State and Configuration
    let currentPersona = localStorage.getItem('agentPersona') || 'Blogger';
    let chatHistory = JSON.parse(localStorage.getItem('chatHistory')) || [];
    let agentThinking = false;

    // Security: Input Sanitization
    function sanitize(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Persona Selection
    const personaSelect = document.getElementById('persona-select');
    personaSelect.value = currentPersona;

    personaSelect.addEventListener('change', (e) => {
        currentPersona = e.target.value;
        localStorage.setItem('agentPersona', currentPersona);
        addMessage(`Persona switched to: ${currentPersona}. Strategy logic updated.`, 'system-intro');
    });

    // Navigation logic
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetView = item.getAttribute('data-view');

            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            renderView(targetView);
        });
    });

    function renderView(viewId) {
        // Clear previous view
        viewContainer.innerHTML = '';

        const section = document.createElement('section');
        section.id = viewId;
        section.className = 'view active';

        switch (viewId) {
            case 'dashboard':
                section.innerHTML = `
                    <div class="welcome-banner">
                        <div class="banner-content">
                            <h1>Welcome back, <span class="text-gradient">Strategist</span></h1>
                            <p>Current Strategy: <strong>${currentPersona}</strong>. Your AI agent has analyzed 5 new trends in your niche.</p>
                        </div>
                    </div>
                    <div class="stat-grid">
                        <div class="stat-card glass">
                            <span class="stat-title">Tracked Keywords</span>
                            <span class="stat-value">1,248</span>
                            <span class="stat-trend up">+12.5%</span>
                        </div>
                        <div class="stat-card glass chart-card">
                            <span class="stat-title">Market Trend Analysis</span>
                            <div class="mini-chart">
                                <svg viewBox="0 0 100 40" class="sparkline">
                                    <path d="M0 35 Q 20 10, 40 30 T 80 5 T 100 20" fill="none" stroke="var(--accent)" stroke-width="2" />
                                </svg>
                            </div>
                        </div>
                        <div class="stat-card glass">
                            <span class="stat-title">Content Velocity</span>
                            <span class="stat-value">12/mo</span>
                            <span class="stat-trend neutral">0%</span>
                        </div>
                        <div class="stat-card glass">
                            <span class="stat-title">Domain Authority</span>
                            <span class="stat-value">48</span>
                            <span class="stat-trend up">+2%</span>
                        </div>
                    </div>
                    <div class="content-row">
                        <div class="card glass flex-2">
                            <h3>Trending in Your Niche</h3>
                            <div class="trend-list">
                                <div class="trend-item">
                                    <span class="trend-name">Sustainable Living 2026</span>
                                    <span class="trend-volume">Exploding</span>
                                </div>
                                <div class="trend-item">
                                    <span class="trend-name">AI Ethics for Bloggers</span>
                                    <span class="trend-volume">High</span>
                                </div>
                                <div class="trend-item">
                                    <span class="trend-name">Zero-Waste Kitchen Hacks</span>
                                    <span class="trend-volume">Steady</span>
                                </div>
                            </div>
                        </div>
                        <div class="card glass flex-1">
                            <h3>Agent Activity Log</h3>
                            <div class="agent-log" id="agent-log">
                                <div class="log-line">> Initializing ${currentPersona} heuristic...</div>
                                <div class="log-line">> Scanning SERP landscape...</div>
                                <div class="log-line">> 5 new content gaps identified.</div>
                            </div>
                        </div>
                    </div>
                `;
                break;
            case 'consultation':
                section.innerHTML = `
                    <h2>Agent Consultation</h2>
                    <p class="subtitle">Complete this profile to help me tailor your strategy.</p>
                    <div class="form-container glass">
                        <div class="form-group">
                            <label>Primary Niche/Industry</label>
                            <input type="text" placeholder="e.g. Sustainable Living, SaaS, Travel">
                        </div>
                        <div class="form-group">
                            <label>Target Audience</label>
                            <textarea placeholder="Who are they? What are their pain points?"></textarea>
                        </div>
                        <div class="form-group">
                            <label>Business Objectives</label>
                            <select>
                                <option>Attract Traffic</option>
                                <option>Generate Leads</option>
                                <option>Direct Sales</option>
                                <option>Brand Awareness</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Top Competitors (3-5)</label>
                            <input type="text" placeholder="URL 1, URL 2, URL 3">
                        </div>
                        <button class="btn btn-primary">Save Profile & Initialize Agent</button>
                    </div>
                `;
                break;
            case 'keywords':
                section.innerHTML = `
                    <div class="view-header">
                        <h2>Keyword Research</h2>
                        <button class="btn btn-secondary">New Analysis</button>
                    </div>
                    <div class="keyword-tool glass">
                        <div class="search-box">
                            <input type="text" placeholder="Enter seed keyword...">
                            <button class="btn btn-primary">Analyze</button>
                        </div>
                        <div class="results-table-container">
                            <table class="results-table">
                                <thead>
                                    <tr>
                                        <th>Keyword</th>
                                        <th>Volume</th>
                                        <th>Difficulty</th>
                                        <th>Intent</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>sustainable decor ideas</td>
                                        <td>12.4K</td>
                                        <td>32</td>
                                        <td><span class="badge info">Informational</span></td>
                                        <td><button class="sm-btn">Add</button></td>
                                    </tr>
                                    <tr>
                                        <td>eco-friendly furniture brands</td>
                                        <td>8.2K</td>
                                        <td>54</td>
                                        <td><span class="badge commercial">Commercial</span></td>
                                        <td><button class="sm-btn">Add</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                `;
                break;
            case 'calendar':
                section.innerHTML = `
                    <h2>Content Calendar - January 2026</h2>
                    <div class="calendar-grid">
                        <!-- Calendar visual placeholder -->
                        <div class="calendar-placeholder glass">
                            <p>Monthly Theme: <strong>Sustainable Kickstart</strong></p>
                            <div class="week-row">
                                <div class="day-card"><span>Jan 5</span><p>Zero Waste Kitchen</p></div>
                                <div class="day-card"><span>Jan 12</span><p>Eco-friendly Cleaning</p></div>
                                <div class="day-card"><span>Jan 19</span><p>Solar Power Guide</p></div>
                            </div>
                        </div>
                    </div>
                `;
                break;
            case 'outlines':
                section.innerHTML = `
                    <h2>SEO Outline Generator</h2>
                    <div class="outline-container glass">
                        <div class="outline-config">
                            <input type="text" value="Top 10 Zero-Waste Kitchen Hacks for 2026">
                            <button class="btn btn-primary">Regenerate</button>
                        </div>
                        <div class="outline-preview">
                            <h3>H1: Top 10 Zero-Waste Kitchen Hacks for 2026</h3>
                            <p><strong>Target Keyword:</strong> Zero-waste kitchen hacks</p>
                            <p><strong>Length:</strong> 1500 - 2000 words</p>
                            <hr>
                            <h4>H2: Why Transition to a Zero-Waste Kitchen?</h4>
                            <ul>
                                <li>Environmental impact of kitchen waste</li>
                                <li>Cost-saving benefits</li>
                            </ul>
                            <h4>H2: 1. Composting Made Easy</h4>
                            <h4>H2: 2. Reusable Food Wraps vs Plastic</h4>
                        </div>
                    </div>
                `;
                break;
            case 'scripts':
                section.innerHTML = `
                    <div class="view-header">
                        <h2>🎬 Video Scripts</h2>
                        <button class="btn btn-primary" id="copy-script-btn">Copy Full Script</button>
                    </div>
                    <p class="subtitle">Viral storytelling format · 11 beats × 15s = 2:45 · ~415 words · Product: Personal Branding for the Invisible Expert</p>
                    <div class="script-product glass">
                        <strong>P-001 — Personal Branding for the Invisible Expert</strong>
                        <p>Strategies for subject matter experts to build a brand without viral social media tactics. For engineers, analysts &amp; quiet high-performers. Easy · Medium interest · Low competition.</p>
                        <p><strong>CTA:</strong> Link in bio / video description (spoken in final beat).</p>
                    </div>
                    <div class="script-beats" id="script-beats">
                        <div class="script-beat glass"><span class="beat-time">[0:00–0:15] Hook</span><p>For five years, Maya was the person everyone called when a project was falling apart. She could find the problem in ten minutes. So why did they hire someone else to lead the team?</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:15–0:30] Wound line</span><p>She asked her manager what she could have done differently. He hesitated, then said, "We just don't know what you do." She stared at him. She had fixed the reporting system. Trained three analysts. Saved the team weeks of work.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:30–0:45] Invisible ritual</span><p>That night she opened her laptop and scrolled through hundreds of closed tickets. Hundreds of problems solved. But almost nothing showed who solved them, or why the work mattered. Every time, she closed the ticket and moved on.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:45–1:00] False rule</span><p>Maya believed good work spoke for itself. But good work doesn't introduce you in a meeting you weren't invited to. And when opportunities came up, decision-makers remembered the voices they'd already heard, not the work they'd never seen.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:00–1:15] Viral myth rejected</span><p>She thought about posting online. But every video told her to post every day, follow trends, and fight for attention. Maya was an analyst. She liked solving problems, not performing for strangers. So she closed the app.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:15–1:30] Product turning point</span><p>A few days later, she found Personal Branding for the Invisible Expert. It offered a different approach: start with the work you already do, explain it clearly, and share it with the people it can actually help.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:30–1:45] Method</span><p>Maya started with one sentence: "I help teams turn messy data into decisions they can trust." Then she chose three projects and wrote down the problem, what she did, and what changed. For the first time, she could see a pattern.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:45–2:00] First action</span><p>She wasn't just closing tickets. She was helping people make better decisions. She added one project story to her LinkedIn profile, shared another at her team meeting, and once a month, posted one useful lesson from her work.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:00–2:15] Twist — 12 likes</span><p>Her first post got twelve likes. Maya almost deleted it. But one of those twelve people sent it to a department head struggling with the same problem. Two weeks later, he invited Maya to help his team.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:15–2:30] Payoff</span><p>She explained her approach, listened to their questions, and helped them find a solution. Afterward, the department head mentioned her work to his colleagues. For once, people were talking about Maya's expertise before she entered the room.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:30–2:45] Final image + CTA</span><p>Six months later, another leadership role opened. This time, people knew her name — and the value she brought. If you're great at what you do but feel invisible, get Personal Branding for the Invisible Expert. Link in bio.</p></div>
                    </div>
                    <div class="script-notes glass">
                        <h3>How the product got her there</h3>
                        <p>Product → one clear sentence → three project stories → LinkedIn + team meeting + one monthly lesson → 12 likes (one was the department head) → invitation → known before entering the room → second leadership role.</p>
                        <p><em>Maya is an illustrative scenario, not a verified testimonial. Full production pack (caption, pinned comment, hook variants) in <code>scripts/personal-branding-invisible-expert-2m45.md</code>.</em></p>
                    </div>
                    <div class="view-header" style="margin-top:32px;">
                        <h2>🎬 Minor Bug Fixes (The Engineer Customers Remember) — 2:45 (V5)</h2>
                        <button class="btn btn-primary" id="copy-script-btn-2">Copy Full Script</button>
                    </div>
                    <p class="subtitle">Rewritten via repo-archive.md skills · 11 beats × 15s = 2:45 · 410 words · Daniel, engineer · Customer Value &amp; Satisfaction · 5 Angles of Approach</p>
                    <div class="script-beats" id="script-beats-2">
                        <div class="script-beat glass"><span class="beat-time">[0:00–0:15] Declarative paradox hook</span><p>Daniel's code kept their three biggest customers from canceling last quarter, yet nobody on the executive floor knew his name. When leadership formed a new Customer Experience task force, another engineer got the seat at the table.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:15–0:30] Concrete Customer Value proof</span><p>Daniel read that email twice. A month earlier, he had joined a Friday support call with an exhausted hospital buyer, traced a broken onboarding screen to one bad timeout, and cut setup from four days to twenty minutes.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:30–0:45] Motif introduced ("minor bug fixes")</span><p>On Monday morning, the sales channel celebrated that hospital renewal with confetti emojis. Daniel's code change sat four links deep at the bottom of Friday's patch notes, grouped under three grey words: minor bug fixes.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:45–1:00] False rule broken</span><p>Daniel assumed happy customers were all the proof an engineer needed. Over coffee, his tech lead shared the uncomfortable truth: executives see retention on a dashboard, yet nobody connects a quiet fix to the customer who stayed.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:00–1:15] Creator routine rejected</span><p>That night, Daniel searched how engineers get noticed at work. Every creator pushed daily hot takes, framework wars, and personal-brand selfies. Daniel cared about customer satisfaction and reliable software. Performing for strangers online felt completely wrong.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:15–1:30] Product turning point</span><p>Then a former teammate sent him Personal Branding for the Invisible Expert. Instead of chasing viral reach, the guide showed quiet specialists how to turn everyday customer work into clear proof that decision-makers immediately recognize.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:30–1:45] 3-Line Customer Value framework</span><p>Using the playbook, Daniel stopped burying his work under minor bug fixes. After every customer-facing release, he wrote three plain lines covering where the user got stuck, what he engineered, and how satisfaction improved.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:45–2:00] Internal + external rhythm</span><p>He rewrote his LinkedIn headline around removing customer friction. Every Friday in Slack, he posted five plain sentences linking shipped fixes to saved renewals. Twice a month, he shared one short teardown on how engineering choices lift satisfaction.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:00–2:15] Setup into twist (41 views)</span><p>None of his posts went viral. His third article, about why frustrated users quit silently before filing a support ticket, got forty-one views. Two weeks later, the VP of Product shared a screenshot of it in a churn meeting.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:15–2:30] Third-floor twist lands</span><p>She told the room they needed an engineer who understood customer value that deeply. Daniel's tech lead unmuted and smiled: "Check the author line. Daniel already works on the third floor." That afternoon, she asked Daniel to co-lead retention engineering.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:30–2:45] Motif redeemed + CTA</span><p>Today, Daniel's customer wins sit on the executive roadmap instead of hiding under minor bug fixes. If your best engineering work goes unseen, get Personal Branding for the Invisible Expert through the link in bio or video description.</p></div>
                    </div>
                    <div class="script-notes glass">
                        <h3>How the product got him there + 5 Angles of Approach (<code>repo-archive.md</code>)</h3>
                        <p><strong>Causal chain:</strong> Product → replaces "minor bug fixes" with a 3-line Customer Value note → LinkedIn headline + 5-sentence Friday Slack note + 2 teardowns/month → 41-view silent-churn post screenshotted by his own VP of Product → "Daniel already works on the third floor" → co-leads retention engineering.</p>
                        <p><strong>5 Distinct Angles in Pack:</strong> (A) <em>Minor Bug Fixes</em> Investigator Twist · (B) <em>Contrarian Receipt</em>: Why high CSAT can stall an engineer's career · (C) <em>Diagnostic Observation</em>: Day-4 silent churn teardown · (D) <em>90-Day Field Test</em>: 12 Fridays of 3-line outcomes (Save-magnet) · (E) <em>Named-Persona Favour</em>: The engineer on Friday support calls (3–5× DM Sends).</p>
                        <p><em>Daniel is an illustrative scenario, not a verified testimonial. Full 5-angle pack in <code>scripts/engineer-customer-value-satisfaction-2m45.md</code>.</em></p>
                    </div>
                `;
                break;
        }
        viewContainer.appendChild(section);

        if (viewId === 'scripts') {
            const bindCopy = (btnId, beatsId, title) => {
                const btn = document.getElementById(btnId);
                if (!btn) return;
                btn.addEventListener('click', async () => {
                    const beats = Array.from(document.querySelectorAll('#' + beatsId + ' .script-beat'))
                        .map(el => el.textContent.trim().replace(/\s+/g, ' ')).join('\n\n');
                    const full = title + '\n\n' + beats + '\n\nCTA: Link in bio / video description.';
                    try {
                        await navigator.clipboard.writeText(full);
                        btn.textContent = 'Copied ✓';
                        setTimeout(() => { btn.textContent = 'Copy Full Script'; }, 2000);
                    } catch (err) {
                        btn.textContent = 'Copy failed — select text manually';
                    }
                });
            };
            bindCopy('copy-script-btn', 'script-beats', 'Script: The Invisible Expert — 2:45 (Personal Branding for the Invisible Expert)');
            bindCopy('copy-script-btn-2', 'script-beats-2', 'Script: Minor Bug Fixes (The Engineer Customers Remember) — 2:45 (Personal Branding for the Invisible Expert)');
        }
    }

    // Initialize with dashboard
    renderView('dashboard');

    function addMessage(text, sender, isThinking = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender} ${isThinking ? 'thinking-bubble' : ''}`;

        if (isThinking) {
            msgDiv.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        } else {
            msgDiv.textContent = text;
            // Record history (exclude system intro and temporary thinking)
            if (sender !== 'system-intro' && !isThinking) {
                chatHistory.push({ text, sender, time: Date.now() });
                localStorage.setItem('chatHistory', JSON.stringify(chatHistory.slice(-50)));
            }
        }

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return msgDiv;
    }

    async function handleAgentResponse(userInput) {
        if (agentThinking) return;
        agentThinking = true;

        const thinkingMsg = addMessage('', 'system', true);

        // Simulated Agentic Delay (Simulating analysis phase)
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

        thinkingMsg.remove();
        const response = getAIResponse(userInput);

        // Typewriter Effect for Agentic Feel
        const finalMsg = addMessage('', 'system');
        let i = 0;
        const speed = 15;

        function typeWriter() {
            if (i < response.length) {
                finalMsg.textContent += response.charAt(i);
                i++;
                chatMessages.scrollTop = chatMessages.scrollHeight;
                setTimeout(typeWriter, speed);
            } else {
                agentThinking = false;
            }
        }
        typeWriter();
    }

    sendBtn.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if (text && !agentThinking) {
            const sanitized = sanitize(text);
            addMessage(sanitized, 'user');
            chatInput.value = '';
            handleAgentResponse(sanitized);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendBtn.click();
        }
    });

    function getAIResponse(input) {
        const lowerInput = input.toLowerCase();
        const personaPrefix = `[MODE: ${currentPersona}] `;

        if (lowerInput.includes('keyword')) {
            let volume = currentPersona === 'Pinterest' ? 'High Savability' : '12.5K';
            return `${personaPrefix}Keyword Analysis Report:
PRIMARY KEYWORD: [Your Seed Prompt]
- Search Volume: ${volume}
- Keyword Difficulty: 32/100
- Intent: ${currentPersona === 'Brand' ? 'Transactional/Commercial' : 'Informational'}
- CPC: $1.20

SECONDARY KEYWORDS:
- sustainable living tips - 5K - 28
- eco friendly lifestyle - 8.2K - 45

LONG-TAIL VARIATIONS:
- how to start a zero waste kitchen
- sustainable home decor ideas 2026

QUESTIONS PEOPLE ASK:
- Is sustainable living expensive?
- How can I reduce my carbon footprint at home?`;
        }

        if (lowerInput.includes('calendar')) {
            return `${personaPrefix}Strategic Content Calendar:
MONTH: February 2026
THEME: The Sustainable Transition

Week 1:
- Feb 2 - "The Zero Waste Kitchen Guide" - Keyword: Zero Waste Kitchen - Intent: Informational - Format: ${currentPersona === 'Pinterest' ? 'Visual Tutorial' : 'Ultimate Guide'}
- Feb 5 - "5 Plastic-Free Swaps" - Keyword: Plastic-Free Swaps - Intent: Commercial - Format: Listicle

PINTEREST INTEGRATION:
- Create 3 pins for 'Kitchen Guide' focusing on 'Before vs After'
- Board: Eco-Friendly Home Tips`;
        }

        if (lowerInput.includes('outline')) {
            return `${personaPrefix}SEO Optimized Outline:
TITLE (H1): ${currentPersona === 'Brand' ? 'Why Your Brand Needs Sustainable Practices' : 'Top 10 Zero-Waste Kitchen Hacks for 2026'}
TARGET KEYWORD: Zero-waste kitchen hacks
SECONDARY KEYWORDS: sustainable kitchen, plastic-free living
RECOMMENDED LENGTH: 1500-2000 words
INTENT: ${currentPersona === 'Brand' ? 'Authority' : 'Educational'}

META DESCRIPTION: Discover the most effective zero-waste kitchen hacks for 2026. Reduce waste, save money, and live sustainably with these 10 actionable tips.

INTRODUCTION:
- Hook addressing the global waste crisis
- Preview what readers will learn

H2: Why Transition to a Zero-Waste Kitchen?
H2: 1. Composting Made Simple
H2: 2. Bulk Buying Strategies
CONCLUSION: Call to action for newsletter signups.`;
        }

        if (lowerInput.includes('daniel') || lowerInput.includes('engineer') || lowerInput.includes('customer value') || lowerInput.includes('customer satisfaction') || lowerInput.includes('minor bug fixes')) {
            return `${personaPrefix}Video Script — Minor Bug Fixes: The Engineer Customers Remember (V5, 2:45, 11 beats × 15s, 410 words):
Product: Personal Branding for the Invisible Expert — for engineers focused on Customer Value & Satisfaction. CTA: link in bio / video description.

[0:00] Daniel's code kept their three biggest customers from canceling last quarter, yet nobody on the executive floor knew his name. Another engineer got the Customer Experience task force seat.
[0:15] He had joined a Friday support call with a hospital buyer, traced a broken onboarding screen to one bad timeout, and cut setup from four days to twenty minutes.
[0:30] Sales celebrated the renewal with confetti. Daniel's code change sat at the bottom of Friday's patch notes under three grey words: minor bug fixes.
[0:45] Tech lead's truth: executives see retention on a dashboard, yet nobody connects a quiet fix to the customer who stayed.
[1:00] He rejected creator culture (daily hot takes, framework wars, personal-brand selfies).
[1:15] A former teammate sent him Personal Branding for the Invisible Expert: turn everyday customer work into clear proof decision-makers recognize.
[1:30] 3-Line Customer Value Note per release: where the user got stuck, what he changed in the code, and how satisfaction improved.
[1:45] Rewrote LinkedIn headline + 5-sentence Friday Slack note + two short customer-friction teardowns a month.
[2:00] His third article (silent churn before tickets) got 41 views. Two weeks later, the VP of Product shared a screenshot of it in a churn meeting.
[2:15] "Check the author line. Daniel already works on the third floor." That afternoon, she asked Daniel to co-lead retention engineering.
[2:30] Today his customer wins sit on the executive roadmap instead of hiding under minor bug fixes. Link in bio or video description.

5 Angles of Approach included in scripts/engineer-customer-value-satisfaction-2m45.md: (A) Minor Bug Fixes Twist, (B) Contrarian High-CSAT Trap, (C) Day-4 Silent Churn Teardown, (D) 90-Day 12-Friday Field Test, (E) Friday Support-Call Tribute (3–5x DM Sends). Daniel is an illustrative scenario, not a verified testimonial.`;
        }

        if (lowerInput.includes('script') || lowerInput.includes('invisible expert') || lowerInput.includes('personal branding') || lowerInput.includes('maya') || lowerInput.includes('video')) {
            return `${personaPrefix}Video Script — The Invisible Expert (2:45, 11 beats × 15s):
Product: Personal Branding for the Invisible Expert — for engineers, analysts & quiet high-performers. CTA: link in bio / video description.

[0:00] For five years, Maya was the person everyone called when a project was falling apart. She could find the problem in ten minutes. So why did they hire someone else?
[0:15] "We just don't know what you do." She had fixed the reporting system. Trained three analysts. Saved the team weeks of work.
[0:30] Hundreds of closed tickets. Almost nothing showed who solved them. Every time, she closed the ticket and moved on.
[0:45] Good work doesn't introduce you in a meeting you weren't invited to.
[1:00] She rejected the viral-posting path — she liked solving problems, not performing for strangers.
[1:15] She found Personal Branding for the Invisible Expert: start with the work you already do, explain it clearly, share it with people it can help.
[1:30] One sentence: "I help teams turn messy data into decisions they can trust." Three projects: problem → what she did → what changed.
[1:45] LinkedIn profile + team meeting + one useful lesson a month.
[2:00] Twelve likes. One of them was a department head. Two weeks later, he invited her to help his team.
[2:15] People were talking about her expertise before she entered the room.
[2:30] Six months later, another leadership role opened — this time her name was known. Get Personal Branding for the Invisible Expert. Link in bio.

Full production pack (caption, pinned comment, hook variants) is in scripts/personal-branding-invisible-expert-2m45.md and the Video Scripts view. Maya is an illustrative scenario, not a verified testimonial.`;
        }

        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return `Hello! I'm your AI Content Strategy Agent, currently operating in ${currentPersona} mode. I can help you with Keyword Research, Content Calendars, SEO Outlines, and Video Scripts (try asking for "script" or "invisible expert"). What niche are we tackling today?`;
        }

        return `${personaPrefix}Analyzing query... I've processed your request. Based on my strategy logic, focusing on topical authority through semantic clusters would be the best next step. Should I generate a keyword report or an SEO outline for you?`;
    }
});

// Add extra CSS for the dynamic views
const sheet = new CSSStyleSheet();
sheet.replaceSync(`
    .form-container { display: flex; flex-direction: column; gap: 20px; max-width: 600px; margin-top: 24px; }
    .form-group { display: flex; flex-direction: column; gap: 8px; }
    .form-group label { font-size: 0.9rem; color: var(--text-secondary); }
    .form-group input, .form-group textarea, .form-group select {
        background: var(--glass);
        border: 1px solid var(--glass-border);
        padding: 12px;
        border-radius: 10px;
        color: white;
        outline: none;
    }
    .subtitle { color: var(--text-secondary); margin-top: 8px; }
    .keyword-tool { margin-top: 24px; }
    .search-box { display: flex; gap: 12px; margin-bottom: 24px; }
    .search-box input { flex: 1; background: var(--glass); border: 1px solid var(--glass-border); padding: 12px; border-radius: 10px; color: white; }
    .results-table { width: 100%; border-collapse: collapse; }
    .results-table th { text-align: left; padding: 12px; border-bottom: 1px solid var(--glass-border); color: var(--text-secondary); font-size: 0.85rem; }
    .results-table td { padding: 16px 12px; border-bottom: 1px solid var(--glass-border); }
    .badge { padding: 4px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; }
    .badge.info { background: rgba(124, 77, 255, 0.2); color: var(--accent); }
    .badge.commercial { background: rgba(255, 152, 0, 0.2); color: #ff9800; }
    .sm-btn { background: var(--glass); border: 1px solid var(--glass-border); color: white; padding: 4px 10px; border-radius: 6px; cursor: pointer; }
    .outline-config { display: flex; gap: 12px; margin-bottom: 24px; }
    .outline-config input { flex: 1; background: var(--glass); border: 1px solid var(--glass-border); padding: 12px; border-radius: 10px; color: white; font-weight: 600; }
    .outline-preview { line-height: 1.6; }
    .outline-preview h3 { margin-bottom: 12px; color: var(--accent); }
    .outline-preview hr { border: 0; border-top: 1px solid var(--glass-border); margin: 20px 0; }
    .calendar-placeholder { padding: 40px; text-align: center; }
    .week-row { display: flex; gap: 12px; margin-top: 20px; }
    .day-card { flex: 1; background: var(--glass); border: 1px solid var(--glass-border); padding: 16px; border-radius: 12px; text-align: left; }
    .day-card span { font-size: 0.8rem; color: var(--text-secondary); }
    .day-card p { margin-top: 8px; font-weight: 600; font-size: 0.9rem; }
`);
document.adoptedStyleSheets = [sheet];
