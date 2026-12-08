/* eslint-disable */
// @ts-nocheck -- ported verbatim from the approved standalone FAQ chatbot snippet
/**
 * AI Agent Domination FAQ chatbot.
 * Answers only from the approved program FAQ; anything not covered or personal
 * gets the fixed WhatsApp fallback reply. No prices are shown.
 * Content, styling and logic are kept exactly as in the approved snippet.
 */

export const FAQ_BOT_CSS = `#aadbot{--b:#0c1636;--p:#172656;--l:#2a3c78;--g:#f5b301;--t:#2ed3b7;--i:#f3f5fb;--m:#b7c0dc;font:15px/1.5 "Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif;color:var(--i);position:fixed;right:20px;bottom:20px;z-index:2147483000;text-align:left}
#aadbot *{box-sizing:border-box;margin:0;min-width:0}
#aadbot .lb{width:62px;height:62px;border-radius:50%;border:0;background:var(--g);color:#14183a;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);display:grid;place-items:center;margin-left:auto}
#aadbot .lb:focus-visible,#aadbot button:focus-visible,#aadbot input:focus-visible{outline:3px solid var(--t);outline-offset:2px}
#aadbot .pn{display:none;flex-direction:column;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100vh - 110px));background:var(--b);border:1px solid var(--l);border-radius:18px;overflow:hidden;box-shadow:0 18px 48px rgba(0,0,0,.45);margin-bottom:12px}
#aadbot.open .pn{display:flex}
#aadbot .hd{background:var(--p);padding:14px 16px;display:flex;gap:12px;align-items:center;border-bottom:1px solid var(--l)}
#aadbot .av{width:38px;height:38px;border-radius:50%;background:var(--g);color:#14183a;display:grid;place-items:center;font-weight:800;flex:none}
#aadbot .hd b{display:block;font-size:16px}
#aadbot .hd small{color:var(--m);font-size:13px}
#aadbot .x{margin-left:auto;background:none;border:0;color:var(--i);font-size:24px;cursor:pointer;width:44px;height:44px;border-radius:10px}
#aadbot .ms{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
#aadbot .m{max-width:86%;padding:10px 14px;border-radius:14px;white-space:pre-line;overflow-wrap:anywhere}
#aadbot .m.bt{background:var(--p);border:1px solid var(--l);border-bottom-left-radius:4px}
#aadbot .m.me{background:var(--g);color:#14183a;align-self:flex-end;border-bottom-right-radius:4px;font-weight:600}
#aadbot .m a{color:var(--g)}
#aadbot .m .cta{display:inline-block;margin-top:10px;background:var(--g);color:#14183a;text-decoration:none;font-weight:700;padding:8px 14px;border-radius:999px}
#aadbot .ch{display:flex;gap:6px;padding:0 16px 10px;overflow-x:auto;scrollbar-width:thin}#aadbot .ch button{flex:none}
#aadbot .ch button{background:transparent;border:1px solid var(--l);color:var(--i);border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer;min-height:36px}
#aadbot .ch button:hover{border-color:var(--g)}
#aadbot form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--l);background:var(--p)}
#aadbot input{flex:1;font:inherit;font-size:16px;padding:10px 14px;border-radius:999px;border:1px solid var(--l);background:var(--b);color:var(--i)}
#aadbot form button{background:var(--g);color:#14183a;border:0;border-radius:999px;padding:0 18px;font:inherit;font-weight:700;cursor:pointer;min-height:44px}
#aadbot .ft{font-size:11.5px;color:var(--m);text-align:center;padding:0 12px 10px;background:var(--p)}
@media(max-width:480px){#aadbot{right:12px;bottom:12px}#aadbot .pn{height:calc(100vh - 100px)}}`;

export const FAQ_BOT_MARKUP = ` <div class="pn" role="dialog" aria-label="Program FAQ chat">
  <div class="hd"><span class="av">AI</span><div><b>AI Agent Domination FAQ</b><small>Ask about the program</small></div><button class="x" type="button" aria-label="Close chat">×</button></div>
  <div class="ms"></div>
  <div class="ch"></div>
  <form><input type="text" placeholder="Type your question…" aria-label="Your question" maxlength="300" autocomplete="off"><button type="submit">Send</button></form>
  <p class="ft">Answers come only from our program FAQ. Results depend on your effort, skills and market demand.</p>
 </div>
 <button class="lb" type="button" aria-label="Open FAQ chat"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z"/></svg></button>`;

/* AI Agent Domination FAQ bot: answers only from approved program content. */
var AADBOT = (function () {
  var WA = "917738633354", WA_TXT = "+91 77386 33354", ENROL = "https://coachshwetagupta.com/enrol";
  var NOTFOUND = "I cannot find it in our FAQ. Please contact us on our Whatsapp number mentioned in the website";
  // Each entry: id, keyword phrases with weights, approved answer (plain text; links added via `links`)
  var KB = [
    { id: "about", k: { "what is": 1, "about": 1, "program": 1, "course": 1, "this program": 3, "this course": 3, "the program": 2, "ai agent domination": 4, "domination": 3, "overview": 3, "tell me": 1, "explain": 1, "details": 1 },
      a: "AI Agent Domination is a 3-month, no-code AI agents program by Coach Shweta Gupta, with live and recorded sessions. You learn it, build it and implement it: 15+ AI agent projects and modules, 200+ hours of live + recorded learning, and 1 year of program access and support." },
    { id: "beginner", k: { "beginner": 4, "beginners": 4, "new to ai": 4, "no experience": 4, "fresher": 3, "non technical": 4, "nontechnical": 4, "non tech": 4, "basic": 2, "never used": 3 },
      a: "Yes! Beginners are welcome. The program is hands-on and beginner-friendly, with step-by-step guidance in every session." },
    { id: "coding", k: { "coding": 4, "code": 3, "programming": 4, "programmer": 3, "developer": 1, "python": 3, "technical background": 3, "no code": 4, "low code": 4 },
      a: "No coding is needed. You build with no-code and low-code tools, with the coach guiding you." },
    { id: "miss", k: { "miss": 4, "missed": 4, "can't attend": 4, "cannot attend": 4, "not attend": 3, "recording": 4, "recordings": 4, "recorded": 2, "absent": 3, "later": 1, "replay": 3 },
      a: "No worries. Every session is recorded. Just watch the recording and bring your questions to the next doubt-clearing session. You can watch recordings any time during your 1-year access." },
    { id: "fulltime", k: { "full time": 4, "fulltime": 4, "working": 2, "job": 1, "busy": 3, "office": 2, "time commitment": 4, "how much time": 4, "hours per week": 4, "weekend": 2, "balance": 2 },
      a: "Yes, you can join while working full-time. There are two live sessions a week (Tuesday evening and Saturday), and recordings let you catch up at your own pace." },
    { id: "guarantee", k: { "guarantee": 5, "guaranteed": 5, "earn": 3, "earning": 3, "income": 3, "money": 2, "how much will i": 4, "returns": 4, "make money": 4, "salary": 3, "placement": 4, "get a job": 4, "job guarantee": 5, "results": 2 },
      a: "No, earning money is not guaranteed. Results depend on your effort, skills and market demand, and individual results vary. The program teaches you the skills and shows you monetization and remote-job opportunities, but what you earn is up to how you apply them." },
    { id: "extra", k: { "extra cost": 6, "extra costs": 6, "additional cost": 6, "hidden": 5, "other cost": 5, "tool cost": 5, "tools cost": 5, "subscription": 4, "pay for tools": 5, "paid tools": 5, "anything else to pay": 5 },
      a: "n8n access is included for 3 months. For any other tool costs, please ask us on WhatsApp at " + WA_TXT + " and we'll help." , wa: true },
    { id: "schedule", k: { "schedule": 5, "timing": 5, "timings": 5, "time": 2, "when": 2, "day": 2, "days": 3, "tuesday": 4, "saturday": 4, "live session": 3, "live sessions": 3, "class": 2, "classes": 2, "ist": 3, "uae": 2, "week": 2 },
      a: "Here's the weekly rhythm:\n• Tuesday, 6:30 PM IST (5:00 PM UAE): account setup and doubt clearing. Set up every tool with guidance and get technical doubts solved.\n• Saturday, 4:00 PM IST (2:30 PM UAE): live project building. Build agents step by step on real projects, plus doubt clearing.\n• Any time: recordings of every session and community support during your 1-year access." },
    { id: "duration", k: { "duration": 5, "how long": 5, "months": 3, "access": 3, "validity": 5, "1 year": 4, "one year": 4, "lifetime": 4, "expire": 4, "length": 3 },
      a: "The program runs for 3 months of live building, and you get 1 year of program access and support, including all recordings. n8n access is included for 3 months." },
    { id: "bonus", k: { "bonus": 5, "bonuses": 5, "free": 2, "extra": 1, "gift": 3, "prompts": 3, "templates": 3, "json": 3, "kloudbean": 4, "agentathon": 4 },
      a: "If you enrol during the workshop, you get 4 bonuses:\n• n8n application: 3 months access to run automations without limits (worth $65)\n• Deploy & monetize your apps: deploy your own apps using Kloudbean, plus GenAI & prompt engineering (worth $100)\n• Completion certificate & Agentathon (worth $100)\n• 4,000 prompts + JSON templates of all workflows and full guides (worth $80)" },
    { id: "certificate", k: { "certificate": 5, "certification": 5, "certified": 4, "completion": 3 },
      a: "Yes, you earn a completion certificate and can take part in the Agentathon. This comes as a bonus when you enrol during the workshop." },
    { id: "curriculum", k: { "learn": 2, "build": 2, "agents": 2, "what will": 2, "curriculum": 5, "syllabus": 5, "modules": 4, "module": 4, "topics": 4, "projects": 3, "covered": 3, "cover": 3, "included": 2, "what do i get": 4, "rag": 3, "mcp": 3, "voice": 3, "whatsapp bot": 3, "telegram": 3, "copilot": 2, "claude": 2, "vibe coding": 3, "email": 2, "scraper": 3, "content": 2 },
      a: "You'll work through 15+ AI agent projects and modules:\n• Foundational AI skills: Claude Essentials, Prompt/Context Engineering, Debugging & Troubleshooting, AI Workflow Implementation, Deployment Fundamentals, Ensure Security\n• Productivity, content & research: Social Content & Video Automation, Job Search & Outreach Automation, Lead/Web Scraper, Stock Analysis Agent, Multi Agentic Use Cases\n• Advanced agents & integrations: Microsoft Copilot Studio Agents, Claude Agents, MCP Servers, Vibe Coding & Deployment\n• Business automation agents: RAG FAQ Agent, Business Analyst Agent, Intelligent Email Sorter, Telegram/WhatsApp Bot, Voice Calling Agent\n• AI monetization fundamentals: Finding Your First Client, Remote AI Jobs" },
    { id: "tools", k: { "tools": 3, "tool": 2, "software": 3, "platform": 3, "n8n": 4, "which tools": 5, "what tools": 5 },
      a: "You'll learn with n8n, Claude, Copilot and all the relevant tools for the agents you build. n8n access is included for 3 months, and the Tuesday sessions help you set up every tool with guidance." },
    { id: "who", k: { "who": 2, "for whom": 5, "who is it for": 6, "who is this for": 6, "is this for": 5, "is it for": 4, "suitable": 4, "eligible": 4, "eligibility": 4, "right for": 3, "profession": 3, "hr": 3, "finance": 3, "marketing": 3, "manager": 3, "freelancer": 3, "freelancers": 3, "entrepreneur": 3, "business owner": 3, "student": 2, "housewife": 2 },
      a: "The program is for two groups:\n• Working professionals who want to upskill in AI and automate repetitive work: IT professionals, project managers, HR, finance, marketing, operations, business analysts and developers.\n• Freelancers & entrepreneurs who want to build AI solutions for businesses: freelancers, consultants, business owners, aspiring AI entrepreneurs and side-income seekers.\nIt's best if you're ready to practice." },
    { id: "paths", k: { "career": 3, "upskill": 4, "upskilling": 4, "monetize": 4, "monetization": 4, "freelancing": 3, "consulting": 3, "side income": 4, "business": 1, "clients": 3, "client": 3 },
      a: "One program gives you two paths with the same AI skills:\n• Career upskilling: learn AI automation, build practical agents, improve productivity and automate repetitive tasks.\n• AI monetization: build AI solutions for businesses, explore freelancing and consulting, create client-ready demos and learn solution pricing.\nResults depend on your effort, skills and market demand." },
    { id: "coach", k: { "coach": 4, "shweta": 3, "trainer": 4, "teacher": 4, "mentor": 4, "instructor": 4, "who teaches": 6, "experience": 2, "background": 2 },
      a: "Your coach is Shweta Gupta, an AI Agents Coach with 15+ years of enterprise technology experience (Huawei, Tata Technologies, Cisco and Technia, Sweden). She has trained 5,000+ professionals, delivered 300+ live sessions, and is an Amazon bestselling author of \"LinkedIn Mastery for Professionals\". She leads a global AI Agents community of 300+ members." },
    { id: "reviews", k: { "review": 4, "reviews": 4, "testimonial": 5, "testimonials": 5, "feedback": 4, "students say": 5, "success": 3, "past students": 5, "proof": 3, "linkedin": 2 },
      a: "You can hear from learners directly:\n• Manvendra: https://youtu.be/AZLz9LLZxws\n• Dilip: https://youtu.be/jDs5FH0f6GE\n• Amit: https://youtu.be/QW5o3aDBUog\n• Jayant: https://www.youtube.com/watch?v=BQPDhLb5wAY&t=611s\n• LinkedIn recommendations: https://www.linkedin.com/in/shwetagupta2021/details/recommendations" },
    { id: "doubts", k: { "doubt": 4, "doubts": 4, "support": 3, "help": 1, "stuck": 4, "error": 3, "errors": 3, "questions": 1, "community": 4, "ask questions": 4 },
      a: "You're never on your own. Doubts are cleared live every Tuesday and Saturday, you learn to debug and fix errors yourself, and you get community support throughout your 1-year access." },
    { id: "enrol", k: { "enrol": 6, "enroll": 6, "enrolment": 6, "enrollment": 6, "join": 4, "register": 5, "registration": 5, "sign up": 5, "signup": 5, "buy": 4, "admission": 5, "start": 2 },
      a: "Wonderful! You can enrol here: " + ENROL + "\nIf you have any questions first, message us on WhatsApp at " + WA_TXT + ".", enrol: true },
    { id: "contact", k: { "contact": 5, "whatsapp": 4, "phone": 4, "number": 3, "call": 3, "talk": 3, "reach": 3, "speak": 3 },
      a: "You can reach us on WhatsApp at " + WA_TXT + ". We're happy to help!", wa: true },
    { id: "hello", k: { "hi": 3, "hello": 3, "hey": 3, "namaste": 3, "good morning": 3, "good evening": 3 }, greet: true,
      a: "Hello! 👋 I'm here to answer your questions about the AI Agent Domination program. Ask me about the schedule, fees, what you'll build, bonuses or anything else about the program." },
    { id: "thanks", k: { "thanks": 4, "thank you": 5, "thankyou": 5, "great": 1, "ok": 1, "okay": 1 }, greet: true,
      a: "You're most welcome! 😊 Anything else you'd like to know about the program?" }
  ];
  // Personal or off-limits topics (and fees, which are not in the FAQ): always give the not-found reply.
  var BLOCK = /\b(invest|investment|investing|stock tips?|shares? to buy|mutual funds?|crypto|bitcoin|portfolio|trading|which stock|price|pricing|fees?|cost of|how much (is|does) (it|this|the (program|course))|rupees|refund|discount|coupon|emi|instal?ments?|batch start|next batch|start date|my (job|salary|company|situation|case|background)|should i|loan)\b/i;
  var GUARANTEE_OK = /\b(guarantee|guaranteed|returns?)\b/i;

  function norm(s) { return " " + s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9₹$'+ ]+/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function has(t, p) { return t.indexOf(" " + p + " ") > -1; }

  function answer(q) {
    var t = norm(q);
    if (t.trim().length < 2) return null;
    var scored = KB.map(function (e) {
      var s = 0; for (var p in e.k) if (has(t, p)) s += e.k[p];
      return { e: e, s: s };
    }).sort(function (a, b) { return b.s - a.s; });
    var top = scored[0];
    // personal or not-covered topics get the not-found reply, unless it is plainly an approved FAQ
    if (/will i (earn|make|get a job)|how much (will|can) i (earn|make)/i.test(q)) return { e: KB.filter(function (x) { return x.id === "guarantee"; })[0], s: 9 };
    if (BLOCK.test(q)) {
      var ok = top.s >= 4 && ["beginner", "coding", "miss", "fulltime", "extra"].indexOf(top.e.id) > -1 && !/invest|stock|crypto|mutual|portfolio|trading|price|pricing|fees?|cost of|how much (is|does) (it|this|the (program|course))|rupees|refund|discount|emi|loan|batch|start date/i.test(q);
      if (!ok) return null;
    }
    if (top.s < 3) return null;
    // greetings only win when nothing substantive matched
    if (top.e.greet) { var sub = scored.filter(function (x) { return !x.e.greet; })[0]; if (sub.s >= 3) return sub; }
    return top;
  }
  return { KB: KB, answer: answer, NOTFOUND: NOTFOUND, WA: WA, WA_TXT: WA_TXT, ENROL: ENROL };
})();

export { AADBOT };

/** Wires up the chat UI inside the #aadbot root. Runs in the browser only. */
export function mountFaqBot(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = "1";

 var ms=root.querySelector(".ms"),ch=root.querySelector(".ch"),f=root.querySelector("form"),inp=root.querySelector("input");
 var started=false;
 var esc=function(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};
 var linkify=function(s){return esc(s).replace(/https?:\/\/[^\s<]+/g,function(u){return '<a href="'+u+'" target="_blank" rel="noopener">'+u+'</a>'})};
 function add(html,who){var d=document.createElement("div");d.className="m "+who;d.innerHTML=html;ms.appendChild(d);ms.scrollTop=ms.scrollHeight}
 function reply(q){
  var r=AADBOT.answer(q),h;
  if(!r) h=esc(AADBOT.NOTFOUND);
  else{h=linkify(r.e.a);if(r.e.enrol)h+='<br><a class="cta" href="'+AADBOT.ENROL+'" target="_blank" rel="noopener">Enrol now</a>';else if(r.e.wa)h+='<br><a class="cta" href="https://wa.me/'+AADBOT.WA+'" target="_blank" rel="noopener">Chat on WhatsApp</a>'}
  setTimeout(function(){add(h,"bt")},350);
 }
 function ask(q){q=q.trim();if(!q)return;add(esc(q),"me");reply(q)}
 var sugg=["Can beginners join?","What are the timings?","Who is this for?","What will I build?","What if I miss a session?","What bonuses do I get?","Is earning guaranteed?","How do I enrol?"];
 ch.innerHTML=sugg.map(function(s){return '<button type="button">'+esc(s)+'</button>'}).join("");
 ch.addEventListener("click",function(e){var b=e.target.closest("button");if(b)ask(b.textContent)});
 f.addEventListener("submit",function(e){e.preventDefault();ask(inp.value);inp.value="";inp.focus()});
 function open(){root.classList.add("open");if(!started){started=true;add("Hi there! 👋 I can answer your questions about the AI Agent Domination program: schedule, what you'll build, bonuses and more. Pick a question below or type your own.","bt")}inp.focus()}
 root.querySelector(".lb").addEventListener("click",function(){root.classList.contains("open")?root.classList.remove("open"):open()});
 root.querySelector(".x").addEventListener("click",function(){root.classList.remove("open")});
 if(root.hasAttribute("data-open")||window.AADBOT_OPEN)open();

}
