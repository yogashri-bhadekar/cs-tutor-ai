<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CS Tutor AI</title>
  <link rel="stylesheet" href="/static/style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@400;600;800&family=JetBrains+Mono:wght@400;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/static/landing.css">
  <link rel="stylesheet" href="/static/games.css">
  <link rel="stylesheet" href="/static/sidebar.css">
  <link rel="stylesheet" href="/static/search.css">
</head>
<body>

<!-- ══════════════════ LANDING PAGE ══════════════════ -->
<section id="landingPage" class="page active">
  <nav class="lp-nav">
    <div class="nav-logo">
      <svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>
      <span class="logo-text">CS Tutor AI</span>
    </div>
    <div class="lp-links">
      <a href="#" onclick="openExplore(); return false;">Learn</a>
      <a href="#" onclick="openExplore('features'); return false;">Features</a>
    </div>
    <a class="lp-btn" href="#" onclick="openExplore(); return false;">Get Started →</a>
  </nav>

  <header class="lp-hero">
    <div>
      <span class="lp-badge">Powered by AI</span>
      <h1 class="lp-title">Master CS,<br><em>one <b>topic</b> at <span class="lp-line">a time.</span></em></h1>
      <p class="lp-sub">Your personal AI tutor for Computer Science. Explore concepts, watch them move, and level up your skills.</p>
      <div class="lp-actions">
        <a class="lp-btn" href="#" onclick="openExplore(); return false;">Start Learning →</a>
      </div>
    </div>
    <div class="lp-stage" id="lpStage">
      <div class="lp-cube c1"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="lp-cube c2"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="lp-cube c3"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="lp-window" id="lpWindow">
        <div class="lp-bar"><i></i><i></i><i></i><span>learn.py</span></div>
<pre><b>def</b> <u>bubble_sort</u>(arr):
    <b>for</b> i <b>in</b> range(len(arr)):
        <b>for</b> j <b>in</b> range(len(arr) - i - 1):
            <b>if</b> arr[j] &gt; arr[j + 1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]</pre>
        <div class="lp-bars" id="lpBars"></div>
      </div>
      <div class="lp-chip code" style="left:2%;top:8%">&lt;/&gt;</div>
      <div class="lp-chip code" style="right:3%;top:4%">Py</div>
      <div class="lp-chip" style="right:0;bottom:12%">
        <svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6"/></svg>
        <span>Learn Python<br>with AI assistance</span>
      </div>
    </div>
  </header>

  <footer class="home-footer">
    <p>Built with FastAPI + Groq AI · Developed by Yogashri Bhadekar</p>
  </footer>
</section>


<!-- ══════════════════ EXPLORE PAGE ══════════════════ -->
<section id="explorePage" class="page">
  <nav class="lp-nav">
    <div class="nav-logo">
      <svg viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>
      <span class="logo-text">CS Tutor AI</span>
    </div>
    <button class="back-to-landing" onclick="showPage('landingPage')">← Home</button>
  </nav>

  <section class="category-section lp-block reveal" id="learn">
    <h2 class="section-title">Choose Your Learning Path</h2>
    <p class="section-sub">Pick a category to explore topics, animations, and AI-powered quizzes</p>
    <div id="categoryGrid" class="category-grid"></div>
  </section>

  <section class="lp-block reveal" id="features">
    <h2 class="section-title">Features</h2>
    <div class="lp-three">
      <div class="lp-box"><h3>Live visualizations</h3><p>Watch arrays, trees, graphs and sorting work step by step.</p></div>
      <div class="lp-box"><h3>AI tutor</h3><p>Get explanations at your level and ask doubts in chat.</p></div>
      <div class="lp-box"><h3>Quizzes and DSA practice</h3><p>Test yourself and get your code rated in Python or Java.</p></div>
    </div>
  </section>

  <footer class="home-footer">
    <p>Built with FastAPI + Groq AI · Developed by Yogashri Bhadekar</p>
  </footer>
</section>

 <!-- ══════════════════ HOME PAGE (per category) ══════════════════ -->
<section id="homePage" class="page">
  <nav class="home-nav">
    <div class="nav-logo">
      <button class="back-to-landing" onclick="goToLanding()">← All Categories</button>
    </div>
    <div class="nav-links">
      <span id="xpDisplay2" class="xp-pill">0 XP</span>
      <button class="nav-cta" onclick="scrollToModules()">View Topics</button>
    </div>
  </nav>

  <header class="home-hero">
    <div class="home-hero-inner">
      <h1 class="hero-title" id="homeTitle">Data Structures</h1>
      <p class="hero-sub" id="homeSubtitle">Pick a topic to start learning</p>
      <button class="btn-primary" onclick="scrollToModules()">Start Learning</button>
    </div>
    <div class="hero-visual">
      <canvas id="heroCanvas" width="380" height="240"></canvas>
    </div>
  </header>

  <section id="modulesSection" class="modules-section">
    <div class="modules-header">
      <h2 class="section-title">Topics</h2>
    </div>
    <div id="modulesGrid" class="modules-grid"></div>
  </section>

  <footer class="home-footer">
    <p>Built with FastAPI + Groq AI · Developed by Yogashri Bhadekar</p>
  </footer>
</section>

<!-- ══════════════════ APP PAGE ══════════════════ -->
<section id="appPage" class="page">

  <nav class="topbar">
    <button class="back-btn" onclick="goHome()">← Topics</button>
    <div class="topbar-title">
      <h2 id="appTitle">Arrays</h2>
      <p id="appSubtitle" class="topbar-sub"></p>
    </div>
    <div style="font-size:11px;font-weight:700;background:linear-gradient(135deg,#1fb6e0,#3a7dff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;white-space:nowrap;">
      Developed by Yogashri Bhadekar
    </div>
    <div class="topbar-right">
      <span id="xpBadge" class="xp-pill">0 XP</span>
      <button id="levelBadge" class="level-btn" onclick="cycleLevel()">Beginner</button>
    </div>
  </nav>

  <div class="app-layout">

    <!-- SIDEBAR -->
    <aside class="sidebar">
      <h3 class="sidebar-title">Topics</h3>
      <div id="sidebarNav"></div>

      <div class="sidebar-progress">
        <div class="sidebar-prog-label">
          <span>Progress</span>
          <span id="sidebarPct">0%</span>
        </div>
        <div class="progress-bar"><div id="sidebarFill" class="progress-fill"></div></div>
      </div>

      <div class="sidebar-streak">
        Streak: <span id="streakCount">0</span>
      </div>
    </aside>

    <!-- MAIN -->
    <main class="main-content">

      <!-- TIP BANNER -->
      <div class="tip-banner" id="tipBanner">
        <span class="tip-icon"></span>
        <span id="tipText"></span>
        <button onclick="nextTip()" class="tip-next">Next tip →</button>
      </div>

      <!-- SPEED CONTROL -->
      <div class="speed-row">
        <label>Animation speed:</label>
        <input type="range" id="speedSlider" min="1" max="5" value="3" oninput="updateSpeed(this.value)">
        <span id="speedLabel">Normal</span>
      </div>

      <!-- VISUALIZATION -->
      <div class="card viz-card">
        <div class="card-header">
          <h2 id="vizTitle">Visualization</h2>
          <div class="viz-tags" id="vizTags"></div>
        </div>
        <div id="vizVariantRow" class="viz-variant-row"></div>
        <canvas id="vizCanvas"></canvas>
        <p id="vizStatus" class="viz-status">Press ▶ Visualize to start</p>
        <div class="controls">
          <button class="btn-primary" onclick="runVisualization()">▶ Visualize</button>
          <button class="btn-secondary" onclick="resetVisualization()">↺ Reset</button>
          <button class="btn-secondary" onclick="randomizeData()">Randomize</button>
        </div>
      </div>

      <!-- AI EXPLANATION -->
      <div class="card" id="explainCard">
        <div class="card-header">
          <h2>AI Explanation</h2>
          <span class="card-badge" id="levelIndicator">Beginner</span>
        </div>
        <div id="explainContent" class="explain-content">
          Click <strong>Explain This</strong> to get an AI-powered explanation at your level 
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <button class="btn-primary" onclick="fetchExplanation()">Explain This </button>
          <button class="btn-secondary" onclick="downloadPDF()">Download PDF</button>
        </div>
      </div>

      <!-- CHAT -->
      <div class="card" id="chatCard">
        <div class="card-header">
          <h2>AI Tutor Chat</h2>
          <div style="display:flex;gap:8px;">
  <button class="clear-chat-btn" onclick="resetChatGreeting()">Clear</button>
  <button class="clear-chat-btn" id="chatExpandBtn" onclick="toggleChatExpand()">Maximize</button>
</div>
        </div>
        <div id="chatMessages">
          <div class="chat-msg bot">Hi! I'm your CS Buddy. Ask me anything about this topic!</div>
        </div>
        <div class="chat-box">
          <!-- FIX: added id="chatInput" and keyboard shortcut via onkeydown -->
          <input id="chatInput" placeholder="Ask a doubt…" onkeydown="if(event.key==='Enter') sendChat()">
          <button class="btn-primary" onclick="sendChat()">Send ↑</button>
        </div>
        <div class="chat-suggestions" id="chatSuggestions"></div>
      </div>

      <!-- QUIZ & PROGRESS -->
      <div class="bottom-row">
        <button class="quiz-start" onclick="openQuiz()">Take the Quiz</button>
        <div class="progress-card">
          <div class="progress-card-header">
            <h3>Your Progress</h3>
            <span id="progressPct">0%</span>
          </div>
          <div class="progress-bar"><div id="overallFill" class="progress-fill"></div></div>
          <p class="progress-sub" id="progressSub">0 of 0 modules completed</p>
          <div class="charts-row">
            <div class="chart-wrap">
              <canvas id="progressPie" width="120" height="120"></canvas>
              <div class="chart-label">Modules Done</div>
            </div>
            <div class="chart-wrap">
              <canvas id="xpPie" width="120" height="120"></canvas>
              <div class="chart-label">XP Earned</div>
            </div>
            <div class="chart-wrap">
              <canvas id="quizPie" width="120" height="120"></canvas>
              <div class="chart-label">Quiz Score</div>
            </div>
          </div>
        </div>
      </div>

    </main>
  </div>
</section>


<!-- ══════════════════ QUIZ PAGE ══════════════════ -->
<section id="quizPage" class="page">
  <nav class="topbar">
    <button class="back-btn" onclick="closeQuiz()">← Back</button>
    <h2 id="quizPageTitle">Quiz</h2>
    <div class="quiz-score-display">Score: <span id="liveScore">0</span></div>
  </nav>
  <div class="quiz-container">
    <div class="quiz-progress-row">
      <div class="progress-bar"><div id="quizProgressFill" class="progress-fill"></div></div>
      <p id="quizProgressPct">0/5</p>
    </div>
    <div id="quizCard" class="card"></div>
  </div>
</section>


<!-- ══════════════════ DSA PROBLEMS — LIST PAGE ══════════════════ -->
<section id="dsaListPage" class="page">
  <nav class="home-nav">
    <div class="nav-logo">
      <button class="back-to-landing" onclick="goToLanding()">← All Categories</button>
    </div>
    <div class="nav-links">
      <span id="xpDisplay3" class="xp-pill">0 XP</span>
    </div>
  </nav>

  <header class="home-hero">
    <div class="home-hero-inner">
      <h1 class="hero-title">DSA Problems</h1>
      <p class="hero-sub">Practice in Python or Java. Submit your own solution and get instant AI-graded feedback.</p>
      <div class="dsa-progress-summary">
        <div class="progress-bar"><div id="dsaOverallFill" class="progress-fill"></div></div>
        <p class="progress-sub" id="dsaOverallSub">0 of 0 problems solved</p>
      </div>
    </div>
  </header>

  <section class="modules-section">
    <div class="modules-header">
      <h2 class="section-title">Problems</h2>
      <div class="filter-row" id="dsaFilterRow">
        <button class="filter-btn active" onclick="filterDsaProblems('all', this)">All</button>
        <button class="filter-btn" onclick="filterDsaProblems('Easy', this)">Easy</button>
        <button class="filter-btn" onclick="filterDsaProblems('Medium', this)">Medium</button>
        <button class="filter-btn" onclick="filterDsaProblems('Hard', this)">Hard</button>
      </div>
    </div>
    <div id="dsaProblemGrid" class="modules-grid"></div>
  </section>

  <footer class="home-footer">
    <p>Built with FastAPI + Groq AI · Made for CS learners </p>
    <p style="margin-top:8px;font-size:15px;font-weight:700;background:linear-gradient(135deg,#1fb6e0,#3a7dff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">
      Developed by Yogashri Bhadekar
    </p>
  </footer>
</section>


<!-- ══════════════════ DSA PROBLEMS — SOLVER PAGE ══════════════════ -->
<section id="dsaSolvePage" class="page">
  <nav class="topbar">
    <button class="back-btn" onclick="closeDsaProblem()">← Problems</button>
    <div class="topbar-title">
      <h2 id="dsaProblemTitle">Problem</h2>
      <p id="dsaProblemTags" class="topbar-sub"></p>
    </div>
    <div class="topbar-right">
      <span id="dsaXpBadge" class="xp-pill">0 XP</span>
      <span id="dsaDifficultyBadge" class="level-btn">Easy</span>
    </div>
  </nav>

  <div class="dsa-solve-layout">
    <div class="card dsa-statement-card">
      <h3>Problem Statement</h3>
      <div id="dsaStatement" class="explain-content"></div>
      <div id="dsaExamples"></div>
      <div id="dsaConstraints"></div>
    </div>

    <div class="card dsa-editor-card">
      <div class="card-header">
        <h2>Your Solution</h2>
        <div class="dsa-lang-toggle" id="dsaLangToggle">
          <button class="lang-btn active" data-lang="python" onclick="switchDsaLang('python')">Python</button>
          <button class="lang-btn" data-lang="java" onclick="switchDsaLang('java')">Java</button>
        </div>
      </div>
      <textarea id="dsaCodeInput" class="dsa-code-input" spellcheck="false"></textarea>
      <div class="controls">
        <button class="btn-primary" onclick="submitDsaSolution()" id="dsaSubmitBtn">▶ Submit & Rate</button>
        <button class="btn-secondary" onclick="resetDsaCode()">↺ Reset Code</button>
        <button class="btn-secondary" onclick="toggleDsaSolution()" id="dsaShowSolutionBtn">Show Solution</button>
      </div>
      <div id="dsaRatingResult" class="dsa-rating-result" style="display:none;"></div>
      <div id="dsaSolutionReveal" class="dsa-solution-reveal" style="display:none;"></div>
    </div>
  </div>
</section>

<!-- TOAST -->
<div id="toast" class="toast"></div>

<script src="/static/app.js"></script>
<script src="/static/curriculum.js"></script>
<script src="/static/chapter.js"></script>
<script src="/static/viz.js"></script>
<script src="/static/ch_stage1.js"></script>
<script src="/static/ch_stage2.js"></script>
<script src="/static/ch_stage2b.js"></script>
<script src="/static/ch_stage2c.js"></script>
<script src="/static/ch_stage3.js"></script>
<script src="/static/ch_stage4.js"></script>
<script src="/static/ch_stage5.js"></script>
<script src="/static/ch_stage6.js"></script>
<script src="/static/ch_stage7.js"></script>
<script src="/static/ch_co.js"></script>
<script src="/static/ch_dm.js"></script>
<script src="/static/ch_se.js"></script>
<script src="/static/ch_toc.js"></script>
<script src="/static/ch_cd.js"></script>
<script src="/static/ch_js.js"></script>
<script src="/static/ch_c.js"></script>
<script src="/static/ch_zero.js"></script>
<script src="/static/account.js"></script>
<script src="/static/help.js"></script>
<script src="/static/play.js"></script>
<script src="/static/playground.js"></script>
<script src="/static/stepper.js"></script>
<script src="/static/viz_variants.js"></script>
<script src="/static/games.js"></script>
<script src="/static/sidebar.js"></script>
<script src="/static/search.js"></script>
<script src="/static/certificates.js"></script>
<script type="module" src="/static/landing.js"></script>
<script>
  // Draw hero canvas after page loads
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(drawHeroCanvas, 300);
  });
</script>
</body>
</html>
