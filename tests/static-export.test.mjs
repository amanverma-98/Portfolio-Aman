// Runtime validation coverage for the exported portfolio structure and verified content.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

const html = readFileSync(new URL("../out/index.html", import.meta.url), "utf8");

describe("static portfolio export", () => {
  it("preserves the reference section order", () => {
    const sectionIds = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(
      ([, id]) => id,
    );

    assert.deepEqual(sectionIds, [
      "top",
      "about",
      "experience",
      "resume",
      "projects",
      "writing",
      "skills",
      "contact",
    ]);
  });

  it("renders a light-default theme toggle", () => {
    assert.match(html, /<html[^>]*data-theme="light"/);
    assert.match(html, /aria-label="Switch to dark mode"/);
    assert.match(html, /class="theme-toggle"/);
  });

  it("contains verified project details and the current CGPA", () => {
    assert.match(html, /Talk2/);
    assert.match(html, /RecruitAI Agent/);
    assert.match(html, /YouTube Chatbot/);
    assert.match(html, /AI ENGINEER/);
    assert.match(html, /8\.87/);
    assert.match(html, /amanverma3789@gmail\.com/);
    assert.match(html, /500\+/);
    assert.match(html, /academic awards and cash prizes/);
    assert.match(html, /Runner-up · GeeksforGeeks/);
    assert.match(html, /HackForge/);
    assert.match(html, /AlgoNex 1\.0/);
    assert.match(html, /Led my team to runner-up at a national-level hackathon/);
    assert.match(html, /Our team placed runner-up among 200\+ participants/);
    assert.match(html, /competing among 250\+ teams from 6 states/);
    assert.match(html, /Guided my team to the Best Innovation award/);
    assert.match(html, /Team OMEGA built an agentic SaaS platform/);
    assert.match(html, /My team placed in the top five among 1,500 teams/);
    assert.doesNotMatch(html, /As team leader/);
    assert.doesNotMatch(html, /\b9\.07\b/);

    const awardOrder = [
      "Runner-up · GeeksforGeeks",
      "Runner-up · HackForge",
      "Best Innovation · AlgoNex 1.0",
    ].map((award) => html.indexOf(award));
    assert.ok(awardOrder.every((position) => position >= 0));
    assert.deepEqual([...awardOrder].sort((a, b) => a - b), awardOrder);
  });

  it("links Talk2 to its GitHub repository", () => {
    assert.match(html, /https:\/\/github\.com\/amanverma-98\/Talk2-A-little-closer/);
    assert.match(html, /aria-label="View Talk2 source on GitHub"/);
  });

  it("uses brand marks for the hero socials and résumé button", () => {
    assert.match(html, /<a class="button button-secondary" href="#resume">/);
    assert.match(html, /aria-label="GitHub"[^>]*>[\s\S]*?brand-icon-github/);
    assert.match(html, /aria-label="LinkedIn"[^>]*>[\s\S]*?brand-icon-linkedin/);
    assert.match(html, /aria-label="Instagram"[^>]*>[\s\S]*?brand-icon-instagram/);
  });

  it("uses the supplied project demos and omits the YouTube demo", () => {
    for (const demoUrl of [
      "https://recruitment-agent-eight.vercel.app/login",
      "https://ayush-care-kiosk.vercel.app/",
      "https://nitd-orbion-x-w7g8.vercel.app/",
      "https://awadh-lease.vercel.app/",
    ]) {
      assert.ok(html.includes(`href="${demoUrl}"`));
    }
    assert.doesNotMatch(html, /youtube-chatbot-by-aman\.streamlit\.app/);

    const sourceLinks = [...html.matchAll(/<a\b[^>]*aria-label="View [^"]+ source on GitHub"[^>]*>[\s\S]*?<\/a>/g)]
      .map(([link]) => link);
    assert.equal(sourceLinks.length, 6);
    assert.ok(sourceLinks.every((link) => link.includes("brand-icon-github")));
    assert.doesNotMatch(html, /class="project-icon"/);
  });

  it("keeps the contact form and email link pointed to Aman", () => {
    assert.match(html, /Send email/);
    assert.match(html, /href="https:\/\/mail\.google\.com\/mail\/\?view=cm&amp;fs=1&amp;to=amanverma3789@gmail\.com"/);
    assert.match(
      html,
      /Hiring, collaborating, building ambitious things, or talking about a little Kohli-inspired aggression, ego and self-belief\. The form goes straight to my inbox\./,
    );
  });

  it("exports the supplied résumé and its sidebar-free preview", () => {
    assert.ok(existsSync(new URL("../assets/Resume-Aman.pdf", import.meta.url)));
    assert.ok(existsSync(new URL("../out/assets/Resume-Aman.pdf", import.meta.url)));
    assert.ok(existsSync(new URL("../out/assets/Resume-Aman.webp", import.meta.url)));
    assert.match(html, /src="\/assets\/Resume-Aman\.webp"/);
    assert.match(html, /href="\/assets\/Resume-Aman\.pdf"/);
  });

  it("exports the optimized hero portrait", () => {
    assert.ok(existsSync(new URL("../assets/profilepic.jpeg", import.meta.url)));
    assert.ok(existsSync(new URL("../out/assets/Aman-Verma.webp", import.meta.url)));
    assert.ok(existsSync(new URL("../out/assets/profilepic.jpeg", import.meta.url)));
    assert.match(html, /src="\/assets\/Aman-Verma\.webp"/);
    assert.match(html, /Aman Verma presenting at an event/);
  });

  it("exports the award photos for the flip cards", () => {
    const awardPhotos = [
      "AgenticPremierLeague.jpg",
      "AlgoNex.jpeg",
      "GeeksforGeeks.jpeg",
      "HackForge.JPG",
      "HackIndia-NITDelhi.jpeg",
      "LeetCode.png",
    ];

    for (const photo of awardPhotos) {
      assert.ok(existsSync(new URL(`../out/assets/${photo}`, import.meta.url)));
      assert.match(html, new RegExp(`/assets/${photo.replace(".", "\\.")}`));
    }

    assert.match(html, /class="receipt-flip-card"/);
    assert.match(html, /role="button"/);
  });

  it("links to the LeetCode profile", () => {
    assert.match(html, /href="https:\/\/leetcode\.com\/u\/coder_aman_18\/"/);
    assert.match(html, /<strong>LeetCode<\/strong>/);
  });

  it("includes the custom domain in the static export", () => {
    assert.equal(
      readFileSync(new URL("../out/CNAME", import.meta.url), "utf8").trim(),
      "amanbuilds.dev",
    );
  });

  it("includes the Medium and X profiles in writing and contact", () => {
    assert.match(html, /https:\/\/medium\.com\/@coderaman18/);
    assert.match(html, /https:\/\/x\.com\/coderaman18/);
    assert.match(html, /MEDIUM \/ CURATED LISTS/);
  });

  it("renders the about watermark and contributed timeline", () => {
    assert.match(html, /class="about-watermark"[^>]*>18</);
    assert.match(html, /class="experience-entry"/);

    const experienceStart = html.indexOf('id="experience"');
    const resumeStart = html.indexOf('id="resume"', experienceStart);
    const experienceHtml = html.slice(experienceStart, resumeStart);
    const cardHeadings = [
      ...experienceHtml.matchAll(
        /<div class="experience-card-heading">([\s\S]*?)(?=<h3\b)/g,
      ),
    ];
    assert.equal(cardHeadings.length, 3);
    assert.ok(cardHeadings.every(([, heading]) => !heading.includes("<svg")));
  });

  it("preserves the provided two-paragraph cricket and interests format", () => {
    assert.match(html, /Off the clock, I&#x27;m almost entirely a cricket problem/);
    assert.match(html, /Virat Kohli is the greatest, and it&#x27;s not just about the/);
    assert.match(html, /RCB has a special place in my heart too/);
    assert.match(html, /experimenting with random ideas that sometimes turn into actual projects/);
    assert.match(html, /I also enjoy writing occasionally/);
    assert.match(html, /watching Kohli bat or rewatching one of his innings/);
    assert.doesNotMatch(html, /I&#x27;m also a little too obsessed with hackathons/);

    const restOfItStart = html.indexOf(">THE REST OF IT</p>");
    const statsStart = html.indexOf('class="about-stats"', restOfItStart);
    const restOfItHtml = html.slice(restOfItStart, statsStart);
    assert.equal((restOfItHtml.match(/<p class="about-prose">/g) ?? []).length, 2);
  });

  it("includes the updated AI engineering work bio", () => {
    assert.match(html, /AI Engineer who genuinely enjoys figuring out what/);
    assert.match(html, /making multiple agents work together to solve real problems/);
    assert.match(html, /Machine Learning, Deep Learning, Generative AI, and Agentic AI/);
    assert.match(html, /Currently, at the Machine Learning Centre of Excellence/);
    assert.match(html, /I&#x27;ve also worked on multilingual RAG chatbots/);
    assert.match(html, /experiences like VisionX, HackForge, and a few others/);
    assert.match(html, /I&#x27;ve led our team in hackathons/);
    assert.match(html, /Outside of projects, I&#x27;m usually grinding LeetCode/);
    assert.match(html, /500\+ problems · LeetCode/);
    assert.match(html, /<strong>500\+<\/strong><span>LEETCODE PROBLEMS SOLVED<\/span>/);
    assert.match(html, /makes a difference when someone depends on it/);
    assert.doesNotMatch(html, /AI Engineer who enjoys building AI systems beyond/);

    const workStart = html.indexOf(">THE WORK</p>");
    const restOfItStart = html.indexOf(">THE REST OF IT</p>", workStart);
    const workHtml = html.slice(workStart, restOfItStart);
    assert.equal((workHtml.match(/<p class="about-prose">/g) ?? []).length, 3);
  });

  it("groups infrastructure skills under databases and omits notebook tools", () => {
    const skillsSection = html.slice(
      html.indexOf('id="skills"'),
      html.indexOf('id="contact"'),
    );

    assert.match(skillsSection, /DATABASES/);
    for (const skill of ["MongoDB", "PostgreSQL", "SQL", "FAISS", "Git", "GitHub", "Docker", "Render", "Vercel"]) {
      assert.match(skillsSection, new RegExp(skill));
    }
    assert.doesNotMatch(skillsSection, /INFRA &amp; TOOLS|Jupyter|Google Colab/);
  });
});
