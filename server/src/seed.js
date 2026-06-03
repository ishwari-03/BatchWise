import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: join(__dirname, '../.env') })

import User from './models/User.model.js'
import Post from './models/Post.model.js'
import Company from './models/Company.model.js'
import Community from './models/Community.model.js'
import Comment from './models/Comment.model.js'

const MONGO_URI = process.env.MONGODB_URI

// ─────────────────────────────────────────
// RAW DATA
// ─────────────────────────────────────────

const colleges = [
  'PICT Pune', 'COEP Pune', 'VIT Pune', 'VJTI Mumbai',
  'SPIT Mumbai', 'DJ Sanghvi Mumbai', 'PCCOE Pune', 'MIT Pune'
]

const branches = ['Computer Engineering', 'Information Technology', 'Electronics', 'ENTC', 'Mechanical']

const userData = [
  { name: 'Arjun Kulkarni',    email: 'arjun@pict.edu',   college: 'PICT Pune',      branch: 'Computer Engineering',    batch: 2024, role: 'senior' },
  { name: 'Sneha Desai',       email: 'sneha@coep.edu',   college: 'COEP Pune',      branch: 'Information Technology',  batch: 2024, role: 'senior' },
  { name: 'Rohit Sharma',      email: 'rohit@vjti.edu',   college: 'VJTI Mumbai',    branch: 'Computer Engineering',    batch: 2024, role: 'senior' },
  { name: 'Priya Mehta',       email: 'priya@vit.edu',    college: 'VIT Pune',       branch: 'Electronics',             batch: 2025, role: 'student' },
  { name: 'Karan Joshi',       email: 'karan@spit.edu',   college: 'SPIT Mumbai',    branch: 'Information Technology',  batch: 2025, role: 'student' },
  { name: 'Ananya Patil',      email: 'ananya@djsce.edu', college: 'DJ Sanghvi Mumbai', branch: 'Computer Engineering', batch: 2025, role: 'student' },
  { name: 'Vivek Nair',        email: 'vivek@pccoe.edu',  college: 'PCCOE Pune',     branch: 'ENTC',                    batch: 2023, role: 'senior' },
  { name: 'Ishita Bose',       email: 'ishita@mit.edu',   college: 'MIT Pune',       branch: 'Information Technology',  batch: 2023, role: 'senior' },
  { name: 'Aditya Rane',       email: 'aditya@pict.edu',  college: 'PICT Pune',      branch: 'Computer Engineering',    batch: 2025, role: 'student' },
  { name: 'Neha Gupta',        email: 'neha@coep.edu',    college: 'COEP Pune',      branch: 'Information Technology',  batch: 2024, role: 'senior' },
  { name: 'Prof. Sandeep Rawat', email: 'sandeep.tpo@pict.edu', college: 'PICT Pune', branch: 'Computer Engineering', batch: 2024, role: 'tpo' },
]

const companyData = [
  {
    name: 'TCS Digital',
    slug: 'tcs-digital',
    description: 'Tata Consultancy Services Digital roles — higher package, stronger technical bar than TCS Ninja.',
    industry: 'IT Services',
    rolesOffered: ['Software Engineer', 'Digital Developer', 'Data Engineer']
  },
  {
    name: 'Infosys',
    slug: 'infosys',
    description: 'One of India\'s largest IT companies with campus hiring across hundreds of colleges.',
    industry: 'IT Services',
    rolesOffered: ['Systems Engineer', 'Digital Specialist Engineer', 'Technology Analyst']
  },
  {
    name: 'Persistent Systems',
    slug: 'persistent-systems',
    description: 'Pune-based product engineering company known for strong technical interviews.',
    industry: 'Product Engineering',
    rolesOffered: ['Software Engineer', 'Associate Engineer', 'Trainee Engineer']
  },
  {
    name: 'KPIT Technologies',
    slug: 'kpit-technologies',
    description: 'Automotive and mobility technology company. Strong presence in Pune colleges.',
    industry: 'Automotive Tech',
    rolesOffered: ['Software Engineer', 'Embedded Engineer', 'Associate Engineer']
  },
  {
    name: 'Capgemini',
    slug: 'capgemini',
    description: 'Global IT and consulting firm. Large campus hiring with multiple tracks.',
    industry: 'IT Consulting',
    rolesOffered: ['Analyst', 'Associate Consultant', 'Software Engineer']
  },
  {
    name: 'Wipro',
    slug: 'wipro',
    description: 'IT services giant with Elite and Turbo tracks for campus placement.',
    industry: 'IT Services',
    rolesOffered: ['Project Engineer', 'Elite Software Engineer', 'Turbo Software Engineer']
  },
  {
    name: 'Barclays',
    slug: 'barclays',
    description: 'British investment bank with strong tech division hiring from premium colleges.',
    industry: 'Banking & Finance',
    rolesOffered: ['Technology Analyst', 'Software Engineer', 'Data Analyst']
  },
  {
    name: 'Deutsche Bank',
    slug: 'deutsche-bank',
    description: 'Global financial services company. Known for rigorous DSA rounds.',
    industry: 'Banking & Finance',
    rolesOffered: ['Technology Analyst', 'Quant Developer', 'Full Stack Engineer']
  },
]

const communityData = [
  { name: 'PICT Pune Placements',       slug: 'pict-placements',    college: 'PICT Pune',         description: 'Official placement discussion community for PICT Pune students.' },
  { name: 'COEP Tech Corner',           slug: 'coep-tech',          college: 'COEP Pune',         description: 'DSA, competitive programming, and placement prep for COEP students.' },
  { name: 'VJTI Mumbai Campus',         slug: 'vjti-campus',        college: 'VJTI Mumbai',       description: 'Everything placement and academics for VJTI Mumbai.' },
  { name: 'Pune Engineering Hub',       slug: 'pune-eng-hub',       college: null,                description: 'Cross-college community for all Pune engineering students.' },
  { name: 'DSA & Competitive Coding',   slug: 'dsa-competitive',    college: null,                description: 'Leetcode, Codeforces, HackerRank — discuss problems and strategies.' },
  { name: 'Off-Campus Opportunities',   slug: 'off-campus',         college: null,                description: 'Share and discover off-campus drives, referrals, and job postings.' },
]

const postData = [
  // ── TCS Digital experiences ──
  {
    title: 'TCS Digital interview experience — all 3 rounds explained in detail',
    content: `Got placed in TCS Digital in October 2023 from PICT Pune. Here's the complete breakdown:\n\n**Round 1 — Online Assessment (90 mins)**\nHeld on TCS iON. 3 sections: Aptitude (30 questions, 20 mins), English (10 questions), Coding (2 problems, 45 mins).\n\nCoding problems I got:\n- Find all subarrays with sum = K (medium level, HashMap approach)\n- Check if a binary tree is balanced\n\nCut-off at our college was 7.5 CGPA. They filtered roughly 40% of students at this stage.\n\n**Round 2 — Technical Interview (45 mins)**\nVery conversational. Started with my resume. Asked about my final year project (I built a job portal in React + Node). Deep dive into how I handled authentication — JWT vs sessions, why I chose one over the other.\n\nThen moved to core CS: OS scheduling algorithms, difference between process and thread, what happens when you type a URL in browser (full networking stack explanation expected).\n\nDSA: They asked me to code binary search on paper. Then asked to modify it to find first and last occurrence of a number.\n\n**Round 3 — HR Interview (20 mins)**\nBasic but important. "Why TCS Digital over Ninja?" — Have a strong answer ready. Talk about the technical challenges and higher package. "Where do you see yourself in 5 years?" Be specific, not generic.\n\n**Verdict:** Selected. Package: 7 LPA. \n\nKey tips:\n- Practice OS + DBMS + Networks — they ask more than DSA in tech round\n- Your project explanation should be flawless\n- Know your resume cold`,
    type: 'experience',
    companyIndex: 0,
    tags: ['tcs-digital', 'interview', 'placement', 'on-campus'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 0,
    upvoteCount: 187,
  },
  {
    title: 'TCS Ninja vs TCS Digital — which should you target and how to switch',
    content: `A lot of juniors ask me this so writing it down properly.\n\n**The difference:**\n- TCS Ninja: 3.5 LPA, lower technical bar, most students qualify\n- TCS Digital: 7 LPA, higher DSA + CS fundamentals bar, separate assessment\n\n**Can you appear for both?** Yes. Same campus drive, different assessment link. Check the email carefully.\n\n**If you only qualify Ninja but want Digital:**\nThere's an internal promotion exam after joining — Prime. Clear it within 6 months of joining and you can move to Digital projects. Most people don't bother but it's possible.\n\n**My recommendation:**\nIf your CGPA is above 7.5 and you've done consistent DSA prep (200+ Leetcode problems), target Digital directly. The extra 3.5 LPA compounds significantly over time.\n\nDon't apply just because everyone else is. Know what you're signing up for.`,
    type: 'tip',
    companyIndex: 0,
    tags: ['tcs', 'salary', 'strategy', 'placement'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 1,
    upvoteCount: 134,
  },

  // ── Infosys experiences ──
  {
    title: 'Infosys InfyTQ certification — what actually matters vs what you can skip',
    content: `Cleared InfyTQ with 78% in July 2023. Here's the honest guide:\n\n**What InfyTQ actually tests:**\n1. Python fundamentals (40% of marks)\n2. SQL (30%)\n3. Pseudo-code logic (20%)\n4. Cloud basics (10%)\n\n**What you can skip:**\nThe full Infosys Learning course is 40+ hours. Skip 90% of it. The actual exam pulls from a question bank that 80% overlaps with these specific topics:\n- Python: list comprehensions, lambda, map/filter, OOP basics\n- SQL: JOINs, GROUP BY, HAVING, subqueries, window functions\n- Cloud: just the terminology — IaaS, PaaS, SaaS, basic AWS services\n\n**The 3 mock tests are everything.**\nDo all 3 mocks in InfyTQ platform. Questions repeat. Not exact copy but same patterns. I saw 4-5 near-identical questions in my actual exam.\n\n**Passing score:** 65% gets you the certification. 80%+ puts you in consideration for SP/DSE role (higher package).\n\nTime: 3 focused days of prep is enough if you already know Python basics.`,
    type: 'tip',
    companyIndex: 1,
    tags: ['infosys', 'infytq', 'certification', 'placement'],
    batch: 2024,
    isAnonymous: true,
    authorIndex: 2,
    upvoteCount: 212,
  },
  {
    title: 'Infosys SP role interview — full experience from someone who cracked it',
    content: `Got Infosys Specialist Programmer (SP) offer — 9.5 LPA. Here's exactly what happened:\n\n**Eligibility:** 7.5+ CGPA, InfyTQ 80%+, no active backlogs.\n\n**Round 1 — Coding Round**\n2 problems, 60 mins.\n- Problem 1 (Easy): String manipulation — check if two strings are anagrams of each other including duplicates\n- Problem 2 (Medium): Given a matrix, find the path from top-left to bottom-right with minimum cost (DP)\n\nI solved both fully. Heard partial solutions sometimes still clear the round if logic is correct.\n\n**Round 2 — Technical Interview**\n45 minutes. Started with my project. Then:\n- Explain REST vs GraphQL (I mentioned GraphQL on my resume so fair game — always be careful)\n- Write code for reversing a linked list\n- What is a deadlock? How do you prevent it?\n- Explain indexing in databases — when would you NOT add an index?\n\n**Round 3 — HR**\nRelaxed. They want to know you're a normal person. Just be honest about your strengths and ask good questions about the SP program.\n\n**Package breakdown:**\nBase: 5.5 LPA + Variable: 1 LPA + Joining bonus: 1.5 LPA + Other benefits ≈ 9.5 LPA CTC\n\nWorth it. SP is proper development work, not support/maintenance.`,
    type: 'experience',
    companyIndex: 1,
    tags: ['infosys', 'specialist-programmer', 'interview', 'on-campus'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 3,
    upvoteCount: 156,
  },

  // ── Persistent Systems ──
  {
    title: 'Persistent Systems interview — toughest on-campus interview I faced',
    content: `Placed at Persistent Systems from COEP, October 2023. They have a reputation for tough interviews and it's deserved.\n\n**Round 1 — Written Test**\nOn their own platform. 3 sections:\n1. Aptitude: Time-speed-distance, probability, permutation-combination (harder than most companies)\n2. Technical MCQ: Pointer arithmetic in C, output prediction, SQL queries\n3. Coding: 2 problems in 40 mins\n\nMy coding problems:\n- Implement a stack that supports getMin() in O(1)\n- Find the longest palindromic substring\n\n**Round 2 — Technical Interview 1 (60 mins)**\nThis was intense. They went deep into Data Structures:\n- Implement a LRU cache from scratch\n- Difference between HashMap and TreeMap with time complexity\n- What data structure would you use to build an autocomplete feature? (Trie — explain operations)\n- OOPS: polymorphism types, method overriding vs overloading with Java examples\n- SQL: complex join query they wrote on paper — I had to predict the output\n\n**Round 3 — Technical Interview 2 (45 mins)**\nMore project-focused. Explained my weather app project. They asked:\n- How does your API rate limiting work?\n- What happens if two users make the same request simultaneously?\n- How would you scale this if 10,000 users hit it at the same time?\n\n**Round 4 — HR (15 mins)**\nFast. Location preference (they asked specifically about relocation to Nagpur/Goa offices). Be honest.\n\n**Package:** 5.5 LPA (Associate Engineer). Strong company for product engineering experience.\n\n**Tips:**\n- Do NOT underestimate their written test. Practice coding MCQs.\n- OOPS is very important — they ask deep Java/C++ questions\n- Have a real project to discuss, not just a tutorial clone`,
    type: 'experience',
    companyIndex: 2,
    tags: ['persistent', 'interview', 'on-campus', 'tough'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 1,
    upvoteCount: 203,
  },

  // ── KPIT ──
  {
    title: 'KPIT Technologies — what it\'s actually like to work there as a fresher',
    content: `6 months into KPIT, here's an honest review for juniors considering it:\n\n**The work:**\nKPIT focuses on automotive software — think AUTOSAR, CAN protocols, embedded C. If you're a CS student used to web/app development, this is a completely different world. It's not bad, just different.\n\nI'm working on ECU software for a European car manufacturer (can't name). The tech stack: Embedded C, Python for testing, some Vector CANalyzer tools.\n\n**Learning curve:**\nFirst 3 months is training. They teach you automotive domain from scratch — don't worry if you know nothing about cars. It's structured and the trainers are good.\n\n**The interview process:**\n- Aptitude + technical MCQ (C, data structures)\n- Coding round: 1-2 problems, usually array/string level\n- Technical interview: C pointers, memory management, OS basics\n- HR round\n\n**Package:** 4.5 LPA for Associate Engineer. Location is Pune (most freshers) which is a big positive.\n\n**Who should join:**\nIf you're interested in systems programming, embedded, or automotive domain — KPIT is excellent. If you want web/product development — look elsewhere.\n\nFeel free to comment with questions.`,
    type: 'resource',
    companyIndex: 3,
    tags: ['kpit', 'review', 'automotive', 'embedded', 'fresher'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 6,
    upvoteCount: 89,
  },

  // ── General tips ──
  {
    title: 'How I went from 0 to 300 Leetcode problems in 4 months — realistic study plan',
    content: `I'm not going to give you a motivational speech. Here's the actual plan that worked:\n\n**Month 1 — Arrays, Strings, HashMap (75 problems)**\nWeek 1-2: Easy problems only. Get the habit first. 2 problems/day.\nWeek 3-4: Medium problems. Two-pointer, sliding window patterns.\n\nResources: NeetCode 150 list. Do this list specifically, not random Leetcode.\n\n**Month 2 — Linked Lists, Stacks, Queues, Trees (75 problems)**\nThis is where most people struggle. Trees especially.\nKey insight: 80% of tree problems are DFS/BFS variations. Master those 2 patterns and you'll handle most tree problems.\n\n**Month 3 — Graphs, Heaps, Greedy (75 problems)**\nGraphs took me 3 weeks alone. BFS, DFS, Dijkstra, Union-Find — do all 4.\nHeaps: just practice the Top K pattern — it shows up everywhere.\n\n**Month 4 — DP, Revision, Mock interviews (75 problems)**\nDP is painful but necessary. Start with 1D DP (climbing stairs, coin change), then 2D DP.\nLast 2 weeks: only mock interviews. Time yourself strictly.\n\n**What actually matters for campus placements:**\nMost companies ask Easy-Medium level. Companies like Deutsche Bank, Barclays ask Hard sometimes.\nFocus on: Arrays, Trees, Graphs, DP in that order of priority.\n\n**The honest truth:**\n300 problems in 4 months = 2.5 problems/day. That's 1-2 hours/day. Completely doable alongside college.\n\nStart now. Not after exams. Now.`,
    type: 'tip',
    companyIndex: null,
    tags: ['dsa', 'leetcode', 'placement-prep', 'coding'],
    batch: 2025,
    isAnonymous: false,
    authorIndex: 0,
    upvoteCount: 341,
  },
  {
    title: 'Resume tips that actually got me shortlisted at 8 companies — no fluff',
    content: `I applied to 12 companies. Got shortlisted at 8. Here's what changed after I rewrote my resume:\n\n**The single biggest mistake: responsibilities instead of impact**\n\nBefore: "Developed a weather application using React and Node.js"\nAfter: "Built a weather app serving 2,000+ daily active users, with 99.8% uptime using Redis caching to handle 500 concurrent requests"\n\nNumbers. Always numbers. Estimate if you have to — just make it believable.\n\n**Project section — the 3 things that matter:**\n1. Tech stack mentioned prominently (recruiters search for keywords)\n2. One sentence on the problem you solved\n3. One metric on the outcome\n\n**What to cut:**\n- "Passionate developer with strong communication skills" — no one reads this\n- Every college event you attended but didn't lead\n- "Familiar with" — if you're not comfortable being interviewed on it, remove it\n- GPA if it's below 7.0 (unless the company requires it)\n\n**The ATS reality:**\nFor big companies (TCS, Infosys, Wipro), a bot reads your resume first. Use the exact keywords from the job description. "React.js" not just "React". "REST API" not "API".\n\n**Format:**\n- 1 page only. No exceptions for freshers.\n- PDF always (never Word — formatting breaks)\n- Name your file: FirstName_LastName_Resume.pdf\n- Font: anything but Comic Sans. Calibri, Garamond, or Georgia work great.\n\nDM me if you want me to review yours. Helped 12 juniors last semester.`,
    type: 'tip',
    companyIndex: null,
    tags: ['resume', 'placement-prep', 'ats', 'tips'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 7,
    upvoteCount: 278,
  },
  {
    title: 'Honest review: Is a 3.5 LPA package worth accepting or should you wait for off-campus?',
    content: `Writing this anonymously because I know it's a sensitive topic at our college.\n\nI accepted a 3.5 LPA offer (Wipro Ninja) in November. My friends kept telling me to reject and try off-campus. Here's what I've concluded after thinking hard:\n\n**Accept if:**\n- Your family needs stability. A 3.5 LPA confirmed offer is real money. Don't gamble with it if you have financial pressure.\n- You don't have the bandwidth to seriously prep for 4-6 more months while handling 8th sem\n- You want the job security of starting in June without the uncertainty\n\n**Reject (try off-campus) if:**\n- You have a strong DSA foundation (200+ Leetcode) and can interview confidently\n- You have 4-6 months to dedicate to serious preparation\n- You have savings or support to cover a gap period\n- Your CGPA is 8+ and you have solid projects\n\n**The math reality:**\nThe jump from 3.5 to 7 LPA early in career is huge — it affects your increment base forever. But only if you can actually get that 7 LPA offer.\n\nOff-campus reality: it takes 3-6 months typically. Rejection is common. Mental health takes a hit. Plan for this.\n\n**My personal take:**\nI accepted the 3.5 LPA. I don't regret it. I'm using the job stability to learn on the side and will switch in 1.5 years with experience. That's a valid path too.\n\nNo judgment either way. Make the decision based on YOUR situation, not peer pressure.`,
    type: 'discussion',
    companyIndex: null,
    tags: ['placement', 'salary', 'decision', 'off-campus'],
    batch: 2024,
    isAnonymous: true,
    authorIndex: 4,
    upvoteCount: 445,
  },

  // ── Barclays ──
  {
    title: 'Barclays Technology Analyst interview — from shortlist to offer letter',
    content: `One of the toughest interviews on our campus drive. But also the most rewarding. Package: 14.5 LPA.\n\n**Eligibility:** 8.0+ CGPA, no backlogs. They're strict. Don't even apply below 8.\n\n**Round 1 — Online Assessment**\nHackerRank platform. 3 coding problems:\n- Easy: FizzBuzz variation\n- Medium: Merge intervals\n- Hard: Largest rectangle in histogram (classic stack problem)\n\nTime: 90 mins. I solved Easy + Medium fully, Hard partially. Still got through. Full solve isn't always needed.\n\n**Round 2 — Technical Interview 1 (DSA focused)**\nAlmost entirely DSA. 60 mins.\n- Implement a queue using two stacks\n- Design a parking lot system (OOP design — they cared about class structure, not just code)\n- Binary tree level-order traversal, then: how would you print in reverse level order?\n- Time complexity of HashMap operations — when does it become O(n)? (hash collision answer expected)\n\n**Round 3 — Technical Interview 2 (Systems + Domain)**\nFinancial domain questions mixed with technical:\n- What is a REST API? Design an API for a banking transaction system\n- Explain ACID properties in databases — why does a bank care about this?\n- What is eventual consistency? When is it acceptable? (Hint: not in banking)\n- Basic networking: what happens in TCP handshake?\n\n**Round 4 — HR + Culture fit**\nThey genuinely want to know your personality. Asked about a time I disagreed with a team decision. Be specific, not textbook.\n\n**Tips for Finance-sector companies:**\n- Understand ACID properties deeply — every finance company asks this\n- System design questions lean toward reliability, not just scalability\n- Research the company — they ask "what do you know about Barclays" and expect a real answer`,
    type: 'experience',
    companyIndex: 6,
    tags: ['barclays', 'finance', 'interview', 'high-package'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 2,
    upvoteCount: 319,
  },

  // ── Community post ──
  {
    title: 'Mega thread: Share your placement status — Batch 2024 PICT Pune',
    content: `Starting this thread so batch 2024 from PICT can share their placement updates in one place.\n\nFormat to share:\nCompany | Role | Package | Round you're in / Result\n\nI'll start:\nTCS Digital | Software Engineer | 7 LPA | Selected ✅\n\nHelps everyone track which companies are still active and what the current status is. Also useful for knowing which companies still have pending results.\n\nPlease upvote so it stays visible to the batch.`,
    type: 'discussion',
    companyIndex: null,
    tags: ['placement', 'batch-2024', 'pict', 'status-update'],
    batch: 2024,
    isAnonymous: false,
    authorIndex: 0,
    upvoteCount: 167,
    communityIndex: 0,
  },
]

const commentData = [
  { postIndex: 0, authorIndex: 3, content: 'This is exactly what I needed. Did they ask anything about system design in the technical round?', isAnonymous: false },
  { postIndex: 0, authorIndex: 0, content: 'No system design for Digital at our college. They focused more on CS fundamentals and the project. System design comes in TCS BPS or higher roles.', isAnonymous: false },
  { postIndex: 0, authorIndex: 8, content: 'What was the exact CGPA cut-off at PICT? I have 7.3 and worried I won\'t be eligible.', isAnonymous: false },
  { postIndex: 0, authorIndex: 0, content: '7.5 was the cut-off at PICT last year. 7.3 might get filtered at the eligibility stage itself — check the official requirement when they announce the drive.', isAnonymous: false },
  { postIndex: 2, authorIndex: 4, content: 'Can you do the 3 mocks multiple times? Or is it one attempt only?', isAnonymous: false },
  { postIndex: 2, authorIndex: 2, content: 'You can attempt each mock twice I think. First attempt shows you the questions, second attempt after reviewing is where you score. Use both attempts.', isAnonymous: false },
  { postIndex: 4, authorIndex: 9, content: 'What kind of projects did they appreciate most in the interview? I have a web app and a small ML model.', isAnonymous: false },
  { postIndex: 4, authorIndex: 1, content: 'They loved anything with real users or real data. If your web app is deployed and has users, talk numbers. ML model is good only if you can explain the math — don\'t mention it casually.', isAnonymous: false },
  { postIndex: 5, authorIndex: 9, content: 'How is the work-life balance at KPIT? Heard IT services companies can be brutal for freshers.', isAnonymous: true },
  { postIndex: 5, authorIndex: 6, content: 'Honestly better than I expected. 9-6 most days. Occasional crunch during release cycles. Training period is the most relaxed — use that time to genuinely learn.', isAnonymous: false },
  { postIndex: 7, authorIndex: 5, content: 'How do you quantify impact if your projects are personal/educational with no real users?', isAnonymous: false },
  { postIndex: 7, authorIndex: 7, content: 'Deploy it. Even 10 users from your friend circle counts. Or: "reduced page load time by 40% after implementing lazy loading." You can always find a metric if you look hard enough.', isAnonymous: false },
  { postIndex: 8, authorIndex: 3, content: 'Thank you for writing this. The peer pressure to reject offers is real and it was making me anxious. This helped me think clearly.', isAnonymous: true },
  { postIndex: 8, authorIndex: 4, content: 'Exact same situation here. Accepted 3.5 LPA and people made me feel like I failed. Reading this helped.', isAnonymous: true },
]

// ─────────────────────────────────────────
// SEED FUNCTION
// ─────────────────────────────────────────

async function seed() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Post.deleteMany({}),
      Company.deleteMany({}),
      Community.deleteMany({}),
      Comment.deleteMany({}),
    ])
    console.log('🧹 Cleared existing collections')

    // ── 1. Create Users ──
    const hashedPassword = await bcrypt.hash('password123', 12)
    const createdUsers = await User.insertMany(
      userData.map(u => ({
        ...u,
        password: hashedPassword,
        bio: `${u.role === 'senior' ? 'Placed student' : 'Aspiring engineer'} at ${u.college}. ${u.batch} batch.`,
        karma: Math.floor(Math.random() * 500) + 50,
      }))
    )
    console.log(`👤 Created ${createdUsers.length} users`)

    // ── 2. Create Companies ──
    const createdCompanies = await Company.insertMany(
      companyData.map((c, i) => ({
        ...c,
        createdBy: createdUsers[i % createdUsers.length]._id,
      }))
    )
    console.log(`🏢 Created ${createdCompanies.length} companies`)

    // ── 3. Create Communities ──
    const createdCommunities = await Community.insertMany(
      communityData.map((c, i) => ({
        ...c,
        createdBy: createdUsers[i % createdUsers.length]._id,
        members: createdUsers
          .slice(0, Math.floor(Math.random() * 5) + 3)
          .map(u => u._id),
        memberCount: Math.floor(Math.random() * 200) + 30,
      }))
    )
    console.log(`🏘️  Created ${createdCommunities.length} communities`)

    // ── 4. Create Posts ──
    const createdPosts = await Post.insertMany(
      postData.map(p => ({
        title: p.title,
        content: p.content,
        type: p.type,
        author: createdUsers[p.authorIndex]._id,
        company: p.companyIndex !== null ? createdCompanies[p.companyIndex]._id : null,
        community: p.communityIndex !== undefined ? createdCommunities[p.communityIndex]._id : null,
        tags: p.tags,
        batch: p.batch,
        college: createdUsers[p.authorIndex].college,
        isAnonymous: p.isAnonymous,
        upvoteCount: p.upvoteCount,
        upvotes: createdUsers
          .slice(0, Math.min(p.upvoteCount, createdUsers.length))
          .map(u => u._id),
        views: Math.floor(p.upvoteCount * (Math.random() * 4 + 3)),
      }))
    )
    console.log(`📝 Created ${createdPosts.length} posts`)

    // ── 5. Create Comments ──
    const createdComments = await Comment.insertMany(
      commentData.map(c => ({
        content: c.content,
        author: createdUsers[c.authorIndex]._id,
        post: createdPosts[c.postIndex]._id,
        isAnonymous: c.isAnonymous,
        upvotes: [],
      }))
    )
    console.log(`💬 Created ${createdComments.length} comments`)

    // ── 6. Link comments back to posts ──
    for (const comment of createdComments) {
      await Post.findByIdAndUpdate(comment.post, {
        $push: { comments: comment._id }
      })
    }
    console.log('🔗 Linked comments to posts')

    // ── 7. Summary ──
    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('🌱 SEED COMPLETE')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log(`Users     : ${createdUsers.length}`)
    console.log(`Companies : ${createdCompanies.length}`)
    console.log(`Communities: ${createdCommunities.length}`)
    console.log(`Posts     : ${createdPosts.length}`)
    console.log(`Comments  : ${createdComments.length}`)
    console.log('\n🔑 Login with any seeded user:')
    console.log('   Email   : arjun@pict.edu')
    console.log('   Password: password123')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err)
    process.exit(1)
  }
}

seed()
