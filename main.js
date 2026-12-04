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
                        <h2>🎬 The Slide With Every Name Except His — 2:45 (V6)</h2>
                        <button class="btn btn-primary" id="copy-script-btn-2">Copy Full Script</button>
                    </div>
                    <p class="subtitle">Original plain-language story · 11 beats × 15s = 2:45 · 416 words (same word length as Maya) · Daniel, engineer · Customer Value &amp; Satisfaction</p>
                    <div class="script-beats" id="script-beats-2">
                        <div class="script-beat glass"><span class="beat-time">[0:00–0:15] The slide without his name</span><p>At the end-of-year meeting, the director showed a slide celebrating their highest customer satisfaction score in four years. Everyone clapped as names were thanked on screen. Daniel's name wasn't there, even though his engineering work made it happen.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:15–0:30] The quiet walk to the car</span><p>Afterward, a teammate leaned over and whispered, "Didn't you fix half the things customers complained about this year?" Daniel smiled and said he didn't mind. On the quiet walk to his car, he knew he did.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:30–0:45] The unseen customer work</span><p>All year, Daniel read the frustrated messages customers sent to support. Whenever people got stuck setting up an account or lost an hour on a confusing page, he quietly fixed it. Customers sent thank-you emails, never knowing his name.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[0:45–1:00] The simple truth</span><p>Daniel always believed that if you took care of customers, your career would take care of itself. What he finally saw was simple. People can love the value of your work and still have no idea it came from you.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:00–1:15] Why loud self-promotion felt wrong</span><p>A friend suggested building a personal brand. Daniel looked online, and every tip felt loud and exhausting, full of daily videos, trend chasing, and constant bragging. Daniel was a quiet engineer. Showing off felt worse than staying invisible.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:15–1:30] Product blends in naturally</span><p>One Sunday night, he found Personal Branding for the Invisible Expert. One simple line inside made him keep reading. Sharing what helps people isn't bragging. It just lets the right people see how you solve problems.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:30–1:45] A calm, simple way to share</span><p>The guide gave him a calm way to start without changing who he was. Instead of talking about code, Daniel wrote down what frustrated the customer, what he made simpler, and how much easier their day became.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[1:45–2:00] One helpful note every two weeks</span><p>Every two weeks, he turned one of those moments into a short, helpful note about making the product better for customers. He shared one with his team and another on LinkedIn, without posting daily or chasing attention.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:00–2:15] The Tuesday desk visit</span><p>At first, only a few coworkers noticed. Then one Tuesday, the head of product stopped by Daniel's desk with his latest post, where he explained a small fix that kept new customers from giving up early.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:15–2:30] Connecting work to the person</span><p>She told him a big client stayed because of that exact change, and until she read his note, she had no idea Daniel built it. That week, she asked him to lead their new customer value team.</p></div>
                        <div class="script-beat glass"><span class="beat-time">[2:30–2:45] Full-circle ending + CTA</span><p>At the next company meeting, when the customer satisfaction slide went up, Daniel wasn't sitting forgotten in the back row. He was presenting it. If your work goes unseen, get Personal Branding for the Invisible Expert. Link in bio or video description.</p></div>
                    </div>
                    <div class="script-notes glass">
                        <h3>How the product naturally got him there</h3>
                        <p>Personal Branding for the Invisible Expert ("Sharing what helps people isn't bragging") → writes down what frustrated the customer, what he made simpler, and how their day improved → shares one short, helpful note every two weeks → head of product reads his post and connects Daniel to the fix that saved a big client → invited to lead the new customer value team → presents the customer satisfaction slide at the next company meeting.</p>
                        <p><em>Daniel is an illustrative scenario, not a verified testimonial. Full production pack in <code>scripts/engineer-customer-value-satisfaction-2m45.md</code>.</em></p>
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
            bindCopy('copy-script-btn-2', 'script-beats-2', 'Script: The Slide With Every Name Except His — 2:45 (Personal Branding for the Invisible Expert)');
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

        if (lowerInput.includes('daniel') || lowerInput.includes('engineer') || lowerInput.includes('customer value') || lowerInput.includes('customer satisfaction') || lowerInput.includes('slide')) {
            return `${personaPrefix}Video Script — The Slide With Every Name Except His (2:45, 11 beats × 15s, 416 words — exact same word length as Maya's script):
Product: Personal Branding for the Invisible Expert — for engineers focused on Customer Value & Satisfaction. CTA: link in bio or video description.

[0:00] At the end-of-year meeting, the director showed a slide celebrating their highest customer satisfaction score in four years. Everyone clapped as names were thanked on screen. Daniel's name wasn't there, even though his engineering work made it happen.
[0:15] Afterward, a teammate whispered, "Didn't you fix half the things customers complained about this year?" Daniel smiled and said he didn't mind. On the quiet walk to his car, he knew he did.
[0:30] All year, Daniel read frustrated customer messages and quietly fixed confusing pages and setup headaches. Customers sent thank-you emails, never knowing his name.
[0:45] People can love the value of your work and still have no idea it came from you.
[1:00] Online advice felt loud and fake — daily videos, trend chasing, and constant bragging.
[1:15] One Sunday night, he found Personal Branding for the Invisible Expert: sharing what helps people isn't bragging. It just lets the right people see how you solve problems.
[1:30] After big fixes, he wrote down what frustrated the customer, what he made simpler, and how much easier their day became.
[1:45] Every two weeks, he shared one short, helpful note with his team and on LinkedIn, without posting daily.
[2:00] One Tuesday, the head of product stopped by his desk holding his latest post about a small fix that kept new customers from giving up early.
[2:15] A big client stayed because of that exact change, and his note showed Daniel built it. That week, she asked him to lead their new customer value team.
[2:30] At the next company meeting, Daniel wasn't forgotten in the back row — he was presenting the customer satisfaction slide. Link in bio or video description.

Full pack is in scripts/engineer-customer-value-satisfaction-2m45.md and the Video Scripts view. Daniel is an illustrative scenario, not a verified testimonial.`;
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
