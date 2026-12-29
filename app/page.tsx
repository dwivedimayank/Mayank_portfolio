"use client";

import { useState } from "react";

const pipeline = [
  { n: "01", title: "Plan & change", tag: "DEVELOPMENT", detail: "A code or content change is prepared locally. Work is tracked, reviewed and kept focused in a feature branch.", checks: ["Update the application code", "Create a feature branch", "Commit the change with a clear message"] },
  { n: "02", title: "Push to GitHub", tag: "SOURCE CONTROL", detail: "The feature branch is pushed to the remote repository, creating a shared source of truth for the change.", checks: ["Push feature branch", "Open a pull request", "Review the diff and request feedback"] },
  { n: "03", title: "Preview deployment", tag: "VERCEL CI/CD", detail: "Vercel detects the branch update and builds a preview deployment. The team can validate the change before it reaches production.", checks: ["Install project dependencies", "Run the production build", "Publish a unique preview URL"] },
  { n: "04", title: "Merge & production", tag: "RELEASE", detail: "After approval, the pull request is merged into the production branch. Vercel builds and deploys the updated site.", checks: ["Approve and merge pull request", "Build from the production branch", "Deploy to the live portfolio URL"] },
  { n: "05", title: "Verify & monitor", tag: "OPERATIONS", detail: "Validate the live experience and review deployment status. If a release has an issue, revert the change or redeploy a known-good commit.", checks: ["Smoke-test key pages and links", "Review deployment logs", "Rollback or redeploy when required"] },
];

export default function Home() {
  const [activeStep, setActiveStep] = useState(0);
  const step = pipeline[activeStep];

  return (
    <>
      <header className="header">
        <a className="brand" href="#home"><span className="brand-mark">MD</span> Mayank Dwivedi<span className="cyan">.</span></a>
        <nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#pipeline">CI/CD pipeline</a><a className="nav-cta" href="#contact">Let's connect ↗</a></nav>
      </header>

      <main>
        <section className="hero wrap" id="home">
          <div>
            <div className="eyebrow"><i /> OPEN TO MEANINGFUL OPPORTUNITIES</div>
            <p className="kicker">Hello, I'm</p>
            <h1>Mayank<br/><span>Dwivedi.</span></h1>
            <h2>Senior Software Engineer <b>/</b> DevOps <b>/</b> GenAI</h2>
            <p className="intro">I build practical automation and enterprise technology solutions — bringing together software engineering, banking domain knowledge, DevOps practices and Generative AI.</p>
            <div className="actions"><a className="btn primary" href="#projects">Explore my work ↘</a><a className="btn ghost" href="#contact">Get in touch</a></div>
            <div className="hero-meta">NOIDA, INDIA <span/> 5+ YEARS EXPERIENCE</div>
          </div>
          <div className="hero-art">
            <div className="orbit one"/><div className="orbit two"/>
            <div className="profile">
              <div className="profile-top"><small>PROFILE_001</small><small className="cyan">● AVAILABLE</small></div>
              <div className="avatar"><strong>MD</strong><small>PROFILE PHOTO</small></div>
              <h3>Mayank Dwivedi</h3><p>Engineering · Automation · AI</p>
              <hr/><div className="stats"><div><b>5+</b><small>YEARS</small></div><div><b>SQL</b><small>CORE STACK</small></div><div><b>AI</b><small>EXPLORING</small></div></div>
            </div>
            <div className="float f1">▣ SQL Engineering</div><div className="float f2">✳ GenAI Workflows</div>
            <div className="code">01&nbsp; automate(impact);<br/>02&nbsp; build(solutions);<br/>03&nbsp; keep_learning();</div>
          </div>
        </section>

        <div className="ticker">SOFTWARE ENGINEERING <i>✳</i> DEVOPS & AUTOMATION <i>✳</i> FINANCIAL CRIME TECHNOLOGY <i>✳</i> GENERATIVE AI <i>✳</i> SOFTWARE ENGINEERING</div>

        <section className="section wrap" id="about">
          <div className="section-head"><label>01 / ABOUT</label><h2>Engineering with<br/><em>purpose and impact.</em></h2></div>
          <div className="two-col"><div><p className="lead">I enjoy turning complex operational challenges into reliable, repeatable and intelligent solutions.</p><p className="muted">I'm a Senior Software Engineer at HCLTech, working in the financial crime and risk management space for ING Bank. My work spans SQL development, automation, production support, change management and agile delivery.</p></div>
            <div className="detail-list"><article><b>01</b><div><strong>Enterprise engineering</strong><p>Supporting banking technology and transaction-monitoring workflows in a regulated environment.</p></div></article><article><b>02</b><div><strong>Automation mindset</strong><p>Reducing manual effort through SQL, PowerShell and orchestration tools.</p></div></article><article><b>03</b><div><strong>AI-forward thinking</strong><p>Exploring practical GenAI applications that fit real developer workflows.</p></div></article></div>
          </div>
        </section>

        <section className="section wrap" id="skills">
          <div className="section-head"><label>02 / TOOLKIT</label><h2>Tools I use to<br/><em>make things work.</em></h2></div>
          <div className="skills">
            <article><span>⌘</span><h3>Development & Data</h3><p>SQL Server · T-SQL · Azure SQL · SQL Profiler · SSIS · Microsoft Fabric</p></article>
            <article><span>⌁</span><h3>Automation & DevOps</h3><p>PowerShell · UAC · Azure DevOps · Git · CI/CD concepts · Windows patching</p></article>
            <article><span>✳</span><h3>AI & Productivity</h3><p>OpenAI models · GenAI workflows · Prompting · Rule-based code checks · Copilot exploration</p></article>
            <article><span>◈</span><h3>Delivery & Operations</h3><p>Incident management · Change management · Agile · Scrum · ServiceNow · MIS reporting</p></article>
            <article><span>◎</span><h3>Domain Knowledge</h3><p>FCRM · AML · KYC · Transaction monitoring · Banking operations</p></article>
            <article><span>↗</span><h3>Ways of Working</h3><p>Technical coordination · Requirements refinement · Documentation · Stakeholder collaboration</p></article>
          </div>
        </section>

        <section className="section wrap" id="experience">
          <div className="section-head"><label>03 / EXPERIENCE</label><h2>Where I've<br/><em>made a difference.</em></h2></div>
          <div className="timeline"><div className="timeline-date">CURRENT</div><div className="timeline-dot"/><div><h3>Senior Software Engineer <span className="pill">HCLTech</span></h3><p className="sub">Client engagement: ING Bank · Financial Crime Risk Management</p><ul><li>Develop and support enterprise solutions across SQL Server, Azure SQL and PowerShell.</li><li>Work on AML/KYC and transaction-monitoring processes in the FCRM domain.</li><li>Support production incidents, problem investigation, change management and Windows patching.</li><li>Contribute to agile delivery through refinement, sprint planning, stand-ups and retrospectives.</li><li>Create solution design documents, runbooks and monthly management information reports.</li><li>Coordinate with technical and business stakeholders to deliver operational improvements.</li></ul></div></div>
          <div className="education"><label>EDUCATION</label><h3>B.Tech, Information Technology</h3><p>SRM Institute of Science and Technology · 2020</p></div>
        </section>

        <section className="section wrap" id="projects">
          <div className="section-head"><label>04 / SELECTED WORK</label><h2>Solving real problems,<br/><em>one project at a time.</em></h2></div>
          <div className="projects">
            <article className="project featured"><label>AUTOMATION / ENTERPRISE</label><div className="diagram"><span>FCRM</span><i/> <b>SQL + PS</b><i/><span>UAC</span></div><h3>SATM Case Reopening Automation</h3><p>Automated the reopening of SATM cases and alerts using PowerShell, SQL stored procedures and UAC. Removed an NPA dependency from the previous FCRM-triggered approach and reduced manual effort by approximately one person-day per day.</p><div className="tags">PowerShell <span>SQL Server</span><span>UAC</span></div><div className="impact">BUSINESS IMPACT <b>~1 person-day saved / day</b></div></article>
            <article className="project"><label>GENERATIVE AI / DEVELOPER TOOLS</label><div className="project-visual ai-visual"><div>✳<small>AI CODE REVIEW</small></div></div><h3>GenAI SQL Code Review Assistant</h3><p>Prototyped an AI-assisted review workflow combining rule-based pre-optimization with an OpenAI model. The flow supports branch creation, commits, pull requests and a review report for developer assessment.</p><div className="tags">OpenAI <span>PowerShell</span><span>Git</span><span>SQL</span></div></article>
            <article className="project"><label>AGILE / AI AUTOMATION</label><div className="project-visual boards"><span>BACKLOG</span><span>IN PROGRESS</span><span>DONE</span></div><h3>Azure Boards Story Assistant</h3><p>An exploration of AI-assisted user-story generation and agile workflow improvement using Copilot, PowerShell and potential Power Apps integration.</p><div className="tags">Azure DevOps <span>Copilot</span><span>PowerShell</span></div><small className="concept">EXPLORATION / CONCEPT</small></article>
            <article className="project"><label>BANKING / DATA</label><div className="project-visual risk"><div>FCRM</div><small>AML · KYC · TM</small></div><h3>Financial Crime Monitoring Solutions</h3><p>Enterprise support and development across financial crime risk management, customer/account relationships, alert handling and transaction-monitoring data workflows.</p><div className="tags">FCRM <span>AML / KYC</span><span>Azure SQL</span><span>SSIS</span></div></article>
          </div>
          <p className="note">ⓘ Project descriptions are intentionally high-level. No confidential client data, internal architecture or proprietary code is included.</p>
        </section>

        <section className="section wrap" id="pipeline">
          <div className="section-head"><label>05 / DEVOPS IN PRACTICE</label><h2>From commit to<br/><em>production deployment.</em></h2></div>
          <p className="pipeline-intro">A practical GitHub + Vercel CI/CD workflow for this portfolio. Select a stage to explore what happens as a change moves from a developer's machine to the live website.</p>
          <div className="pipeline-layout">
            <div className="pipeline-steps">{pipeline.map((item, index) => <button key={item.n} className={`pipeline-step ${activeStep === index ? "active" : ""}`} onClick={() => setActiveStep(index)}><span>{item.n}</span><strong>{item.title}</strong><small>{item.tag}</small><b>↗</b></button>)}</div>
            <div className="pipeline-detail"><label>PIPELINE STAGE {step.n} / 05</label><h3>{step.title}</h3><p>{step.detail}</p><ul>{step.checks.map(check => <li key={check}><span>✓</span>{check}</li>)}</ul><div className="pipeline-progress">{pipeline.map((item, index) => <i key={item.n} className={index <= activeStep ? "done" : ""}/>)}</div><small className="pipeline-caption">GITHUB REPOSITORY&nbsp; → &nbsp;VERCEL&nbsp; → &nbsp;LIVE SITE</small></div>
          </div>
          <div className="pipeline-callout"><b>How this deployment works</b><p>Vercel's Git integration automatically creates preview deployments for non-production branches and deploys the configured production branch. This portfolio does not need a separate GitHub Actions workflow for the basic deployment path. Build checks and tests can be added as the project grows.</p></div>
        </section>

        <section className="section wrap">
          <div className="recognition"><div><label>06 / ENGINEERING APPROACH</label><h2>Good engineering is<br/><em>measured by impact.</em></h2><p>Whether I'm resolving a production issue, automating a repetitive task or prototyping an AI assistant, I focus on outcomes that make teams more effective and systems more dependable.</p></div><div className="principles"><article><b>↗</b><div><strong>Operational efficiency</strong><small>Reduce repetitive work and manual dependencies.</small></div></article><article><b>◈</b><div><strong>Reliable delivery</strong><small>Build with supportability, documentation and change control in mind.</small></div></article><article><b>✳</b><div><strong>Continuous learning</strong><small>Apply emerging tools thoughtfully to real engineering problems.</small></div></article></div></div>
        </section>

        <section className="section wrap contact" id="contact"><label>07 / CONTACT</label><h2>Have a challenge<br/>worth <em>solving?</em></h2><p>I'm interested in connecting with engineering teams, collaborators and people working on meaningful technology problems.</p><div className="actions"><a className="btn primary" href="mailto:YOUR_EMAIL@example.com">Email me ↗</a><a className="btn ghost" href="https://www.linkedin.com/in/YOUR-LINKEDIN/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a className="btn ghost" href="https://github.com/YOUR-GITHUB" target="_blank" rel="noreferrer">GitHub ↗</a></div><div className="contact-foot">NOIDA, INDIA <span>LET'S BUILD SOMETHING USEFUL.</span></div></section>
      </main>
      <footer><a className="brand" href="#home"><span className="brand-mark">MD</span> Mayank Dwivedi<span className="cyan">.</span></a><span>Designed & built with intention · © {new Date().getFullYear()}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </>
  );
}
