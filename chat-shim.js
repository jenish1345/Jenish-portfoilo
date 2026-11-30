/* Answers the contact chat in the browser, from Jenish's résumé and projects.
   Stands in for the /api/chat function until one is deployed, and gives
   /api/geo an empty answer so nothing waits on a missing server. */
(function () {
  var KB = [
    [["ai", "agent", "agents", "llm", "rag", "safety", "kind", "work", "take"],
      "I build AI-agent systems with guardrails: Firebreak rehearses an agent's action in a sandbox before it runs, Claimguard only cites statutes from a verified table, and AegisNet checks counter-evidence before briefing a human. I also do retrieval, data pipelines and knowledge graphs."],
    [["full", "stack", "app", "website", "web", "build", "react", "next"],
      "Yes. I build full-stack apps: React and Next.js front ends on Node and Express APIs, with PostgreSQL, MongoDB or Oracle behind them. House of Elleora is a live example: 115 products, UPI payments and WhatsApp orders."],
    [["project", "run", "process", "usually", "how"],
      "Usually: a short call to understand the goal, a written scope and timeline, designs approved before code, then building with regular updates, testing on real devices and a calm launch. I stay around after launch for fixes."],
    [["price", "cost", "budget", "rate", "pricing", "charge"],
      "It depends on scope. Send me what you need, your timeline and a rough budget, and I'll reply within 24 hours with a scope and an estimate."],
    [["full-time", "fulltime", "job", "role", "roles", "hire", "hiring", "available", "intern", "internship", "open"],
      "Yes, I'm open to full-time roles, internships and freelance work in software engineering, AI/ML, Oracle APEX and data. I'm in my final year of B.Tech IT, graduating in 2027."],
    [["experience", "internships", "ontographica", "freight", "apex", "oracle", "port", "career"],
      "Four roles so far: AI Engineering intern at Ontographica (now), Oracle APEX Developer intern at Freight Global Networks, freelance developer for House of Elleora, and IT & Software intern at VOC Port Trust in 2024."],
    [["skills", "stack", "tech", "languages", "tools", "python"],
      "Python, TypeScript, JavaScript and Java; React and Next.js; Node and Express; PostgreSQL, MongoDB and Oracle; Oracle APEX and PL/SQL; RDF, OWL and SPARQL; TensorFlow, scikit-learn and pandas; Git and Docker."],
    [["education", "college", "degree", "study", "student", "btech", "university"],
      "B.Tech in Information Technology at Loyola-ICAM College of Engineering and Technology, Chennai (2023 to 2027), focused on data science, machine learning and AI."],
    [["contact", "email", "reach", "mail", "phone", "linkedin", "github"],
      "Email me at antonyjenishfernando@gmail.com, or find me on LinkedIn and GitHub (jenish1345). I reply within 24 hours."],
    [["where", "location", "based", "chennai", "india", "remote", "timezone"],
      "I'm in Chennai, India (IST, UTC+5:30), and happy to work remotely with teams anywhere."],
    [["hi", "hello", "hey", "yo"],
      "Hi! Ask me about your project, my AI work, my experience, or whether I'm free to take something on."]
  ];
  function answer(q) {
    var t = (q || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/);
    var best = null, score = 0;
    KB.forEach(function (e) {
      var s = e[0].reduce(function (n, k) { return n + (t.indexOf(k) > -1 ? 1 : 0); }, 0);
      if (s > score) { score = s; best = e[1]; }
    });
    return best || "Good question. I'd rather answer that one myself: email antonyjenishfernando@gmail.com and I'll reply within 24 hours.";
  }
  var real = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (/\/api\/chat(\?|$)/.test(url)) {
      var body = {};
      try { body = JSON.parse((init && init.body) || "{}"); } catch (e) {}
      var msgs = body.messages || [];
      var last = msgs.length ? msgs[msgs.length - 1].content : "";
      var reply = JSON.stringify({ content: answer(last), thread: body.thread || "local" });
      return new Promise(function (r) {
        setTimeout(function () { r(new Response(reply, { headers: { "Content-Type": "application/json" } })); }, 700 + Math.random() * 600);
      });
    }
    if (/\/api\/geo(\?|$)/.test(url)) {
      return Promise.resolve(new Response("{}", { headers: { "Content-Type": "application/json" } }));
    }
    return real(input, init);
  };
})();
