/* Ask Sneha AI — no-API portfolio chatbot.
   Answers come only from Sneha's approved Q&A (139 questions, 30 Dec 2026).
   Keyword matching in the browser; no data leaves the page. */
(function () {
  "use strict";

  var PROJECTS = {
    shopkart: {
      tag: "E-commerce Analytics",
      title: "ShopKart India",
      desc: "Profitability analytics on 150K orders and 27K customers — 12-table PostgreSQL model, 8-page Power BI dashboard, RFM analysis.",
      chips: ["PostgreSQL", "Python", "Power BI", "DAX"],
      link: "https://github.com/snehagupta-data/shopkart-india-ecommerce-analytics"
    },
    lendx: {
      tag: "Finance Analytics",
      title: "LendX Finance",
      desc: "Loan portfolio and risk analytics — 4,000 loans, 981 customers, 20 branches, 30 SQL queries, 7-page Power BI dashboard.",
      chips: ["PostgreSQL", "Power BI", "Power Query"],
      link: "https://github.com/snehagupta-data/LendX-Finance-Loan-Portfolio-Performance-Risk-Analytics"
    },
    ab: {
      tag: "Experimentation",
      title: "Discount Framing A/B Test",
      desc: "₹200 OFF vs 20% OFF — which discount framing drives better conversion, tested with SQL, Python and statistics.",
      chips: ["SQL", "Python", "Statistics", "Power BI"],
      link: "https://github.com/snehagupta-data/ecommerce-discount-ab-test"
    }
  };

  var DATA = {"intents": [{"id": 1, "tier": 3, "k": ["hello", "hii", "hey", "namaste", "good morning", "good afternoon", "good evening", "hi"], "t": "Hello! Welcome to Sneha's portfolio. I am her AI assistant — ask me about her skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 2, "tier": 3, "k": ["how are you", "how r u", "kaisi ho", "kaise ho", "whats up", "what's up", "how is it going"], "t": "I'm doing well, thank you for asking! How can I help you — would you like to know about Sneha's skills, projects, or internship availability?", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 3, "tier": 3, "k": ["become friend", "be friends", "be my friend", "friendship", "dost ban", "dosti", "friends bane", "friend banna"], "t": "That's kind of you! I keep this space professional, but you are most welcome to connect with Sneha on LinkedIn — she is happy to connect with people from the data community.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 4, "tier": 3, "k": ["your age", "how old", "umar", "date of birth", "dob", "birthday", "age kya", "kitni age"], "t": "I don't share personal details like age here. I am a final-year Data Science student, graduating in April 2027. Ask me about my skills or projects instead!", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 5, "tier": 3, "k": ["single", "boyfriend", "girlfriend", "married", "shaadi kab", "relationship status", "can we meet", "meet me", "milne aa", "meet up"], "t": "I keep this space professional, so I don't answer personal questions. I am happy to talk about my skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 6, "tier": 3, "k": ["instagram", "insta id", "insta", "snapchat", "telegram", "ig id"], "t": "My Instagram is @snehagupta.me. For professional conversations, LinkedIn or email is the best way to reach me.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 7, "tier": 3, "k": ["whatsapp", "call you", "call kar", "phone par baat", "talk to you", "baat karni hai", "can we talk", "call me"], "t": "For a call or a detailed discussion, please first reach out on LinkedIn or email. My phone number is also in the Contact section of this website.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 8, "tier": 3, "k": ["hobby", "hobbies", "free time", "pasand kya", "shauq", "shauk"], "t": "Right now my focus is data analytics, my final-year studies, and building towards Data Science. My projects are the best place to see what I enjoy working on.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 9, "tier": 3, "k": ["what do you do", "currently doing", "kya karti ho", "kya kar rahi", "what are you doing", "abhi kya"], "t": "I am a final-year Data Science student from Vasai, Mumbai. I work with SQL, Python, Power BI and Excel, and I am currently looking for a Data Analyst internship.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 10, "tier": 3, "k": ["your name", "naam kya", "who are you", "kaun ho", "kon ho", "tum kaun"], "t": "I am Sneha's AI assistant. Sneha Gupta is a final-year Data Science student from Vasai, Mumbai, focused on SQL, Python, Power BI and Excel.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 11, "tier": 3, "k": ["help me", "teach me", "sikha do", "guide me", "mentor", "meri help", "mujhe sikhao"], "t": "I can only answer questions about Sneha's profile here. For guidance or a conversation, please connect with her on LinkedIn.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 12, "tier": 3, "k": ["joke", "funny", "hasao", "joke sunao"], "t": "I am better with data than jokes! Ask me about Sneha's projects — ShopKart, LendX, or her A/B test.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 13, "tier": 3, "k": ["thank you", "thanks", "shukriya", "dhanyavad", "thanku"], "t": "You are welcome! If you would like to talk to Sneha, LinkedIn or email is the best way.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 14, "tier": 3, "k": ["bye", "goodbye", "alvida", "see you later"], "t": "Goodbye, and thank you for visiting Sneha's portfolio!", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 15, "tier": 3, "k": ["real person", "are you real", "bot ho", "human ho", "insaan ho", "are you a bot", "real ho"], "t": "I am Sneha's AI assistant, not Sneha herself. I answer from her approved profile data. To talk to Sneha directly, please use LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 16, "tier": 3, "k": ["about yourself", "introduce yourself", "your introduction", "intro do", "apne baare", "tell me about sneha", "about sneha"], "t": "I am Sneha Gupta, a final-year Data Science student from Vasai, Mumbai, focused on SQL, Python, Power BI and Excel. I am looking for a Data Analyst internship (Mumbai / remote India).", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 17, "tier": 3, "k": ["where are you located", "where are you from", "your location", "kahan rehti", "kaha rehti", "kahan se ho", "based where", "location kya", "vasai", "mumbai se"], "t": "I am based in Vasai, Mumbai. I am open to roles in the Mumbai region and remote roles in India, and I am ready to relocate for the right opportunity — we can discuss the terms.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 18, "tier": 3, "k": ["relocat", "shift hone", "dusre sheher", "other city", "ready to move", "move karne", "relocation"], "t": "Yes, I am ready to relocate for the right opportunity. We can discuss the terms — please contact me on LinkedIn or email.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 19, "tier": 3, "k": ["remote", "work from home", "wfh", "onsite", "on-site", "hybrid", "office se kaam", "ghar se kaam"], "t": "I am open to on-site roles in the Mumbai region and remote roles anywhere in India.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 20, "tier": 3, "k": ["internship", "available for", "job chahiye", "opportunity hai", "fresher role", "full time role", "full-time role", "job ke liye", "naukri", "vacancy", "opening hai", "hire karna"], "t": "Yes, I am actively looking for a Data Analyst internship in Mumbai or remote (India), and I am open to entry-level Data Analyst roles. For the exact start date, please contact me directly.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 21, "tier": 3, "k": ["notice period", "joining date", "when can you join", "kab join", "start date", "immediately join", "join kar sakti", "kab se start"], "t": "For the exact start date and schedule, please contact me directly — I will confirm based on my college commitments.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 22, "tier": 3, "k": ["salary", "stipend", "ctc expectation", "package", "kitni salary", "kitna stipend", "compensation", "pay expectation", "salary expectation"], "t": "I am ready to discuss compensation based on the role and responsibilities. Please contact me on LinkedIn or email to discuss further.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 23, "tier": 3, "k": ["why should we hire", "why hire", "your strength", "strengths", "good fit", "suitable candidate", "kyu hire", "kyun hire", "hire kyun"], "t": "I combine SQL, Python, Power BI and Excel with end-to-end project work in e-commerce, finance and experimentation, and I am actively building towards Data Science. The best way to judge my work is my projects.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 24, "tier": 3, "k": ["work experience", "experience hai", "worked before", "previous experience", "job experience", "company mein kaam"], "t": "I do not have full-time professional experience yet. My experience is project-based — end-to-end analytics in e-commerce, finance and A/B testing — plus a DataCamp Associate Data Analyst certification.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 25, "tier": 3, "k": ["your skills", "skills kya", "skill set", "technologies you know", "tools you know", "kya kya aata", "skills batao", "expertise"], "t": "My core skills are SQL (PostgreSQL), Python (Pandas, NumPy, Matplotlib, Seaborn), Power BI, Excel and Tableau — data cleaning, EDA, dashboard development and KPI reporting. I am currently learning Machine Learning.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 26, "tier": 2, "k": ["sql", "postgres", "mysql", "database query", "queries likh"], "t": "Yes, SQL is one of my core skills — I work with PostgreSQL, including joins, CTEs and analytical queries. My ShopKart and LendX projects are built on it.", "cards": ["shopkart"], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 27, "tier": 2, "k": ["python", "pandas", "numpy", "matplotlib", "seaborn"], "t": "Yes, I use Python for data analysis — Pandas, NumPy, Matplotlib and Seaborn for cleaning, EDA and visualisation.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 28, "tier": 2, "k": ["power bi", "powerbi", "tableau", "excel", "dashboard banati", "visualisation tool", "visualization tool"], "t": "Yes, I build dashboards in Power BI and Tableau, and I work with Excel for analysis and reporting. My ShopKart dashboard has 8 pages and LendX has 7.", "cards": ["lendx"], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 29, "tier": 2, "k": ["machine learning", "deep learning", "artificial intelligence", "ml aata", "ai aata", "ml seekh"], "t": "My core strength today is data analytics. I am currently learning Machine Learning as part of my final-year Data Science studies.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 30, "tier": 2, "k": ["statistics", "maths", "math", "probability", "stats"], "t": "Statistics is part of my Data Science studies, and I have applied it in my A/B testing project.", "cards": ["ab"], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 31, "tier": 3, "k": ["languages do you speak", "language", "bhasha", "kaunsi language", "konsi language"], "t": "I speak Hindi and English.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 32, "tier": 3, "k": ["show me your projects", "your projects", "projects dikhao", "project dikhao", "projects batao", "portfolio work", "what have you built", "kya banaya", "projects kya"], "t": "These are my three main projects. Tap any card to see the full project:", "cards": ["shopkart", "lendx", "ab"], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 33, "tier": 1, "k": ["shopkart", "e-commerce project", "ecommerce project", "shop kart"], "t": "ShopKart is my e-commerce profitability project.", "cards": ["shopkart"], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 34, "tier": 1, "k": ["lendx", "loan project", "finance project", "lend x", "banking project"], "t": "LendX is my finance and risk analytics project:", "cards": ["lendx"], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 35, "tier": 1, "k": ["a/b test", "ab test", "a b test", "discount framing", "discount project", "experiment project"], "t": "This is my experimentation project:", "cards": ["ab"], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 36, "tier": 3, "k": ["education", "college", "degree", "cgpa", "padhai", "university", "qualification", "course kya", "bsc", "b.sc"], "t": "I am in the final year of my B.Sc. in Data Science at Vidyavardhini's Annasaheb Vartak College, Mumbai, graduating in April 2027. My CGPA is 8.8.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 37, "tier": 3, "k": ["certification", "certificate", "datacamp", "certified"], "t": "I hold the DataCamp Associate Data Analyst certification, earned in November 2026.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 38, "tier": 3, "k": ["contact you", "contact kaise", "sampark", "reach you", "email id", "email address", "connect kaise", "contact details", "contact info"], "t": "You can reach me on LinkedIn (linkedin.com/in/snehagupta-analyst) or by email at snehagupta.contact@gmail.com. My phone number is in the Contact section of this website.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 39, "tier": 3, "k": ["phone number", "mobile number", "number do", "phone no", "contact number", "number kya"], "t": "My phone number is available in the Contact section of this website. You can also reach me on LinkedIn or by email at snehagupta.contact@gmail.com.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 40, "tier": 3, "k": ["resume", "cv bhejo", "cv do", "resume milega", "your cv"], "t": "Yes — please use the Resume button on this website to download my resume.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 41, "tier": 3, "k": ["github", "repositories", "repo link", "code kahan", "github profile"], "t": "My GitHub is github.com/snehagupta-data — all three main projects are linked there, and the project cards here open them directly.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 43, "tier": 3, "k": ["how was your day", "day kaisa", "din kaisa"], "t": "It has been a good day, thank you! How can I help you — skills, projects, or internship availability?", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 44, "tier": 3, "k": ["good night", "shubh ratri"], "t": "Good night! Thank you for visiting Sneha's portfolio.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 45, "tier": 1, "k": ["favourite project", "favorite project", "best project", "sabse achha project", "proud project"], "t": "ShopKart India is a good place to start — e-commerce profitability analytics with PostgreSQL, Python and an 8-page Power BI dashboard.", "cards": ["shopkart"], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 46, "tier": 3, "k": ["learning currently", "currently learning", "abhi seekh", "kya seekh rahi", "learning these days"], "t": "I am currently learning Machine Learning as part of my final-year Data Science studies, while strengthening my analytics skills.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 47, "tier": 3, "k": ["career goal", "five years", "5 years", "future goal", "goal kya", "dream job", "future plan"], "t": "My goal is to grow as a Data Analyst and build towards Data Science, working on real business problems with data.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 48, "tier": 3, "k": ["why data", "why analytics", "data science kyun", "analytics kyun", "why did you choose"], "t": "I enjoy finding patterns in data and turning them into clear decisions — that is what my projects focus on.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 49, "tier": 3, "k": ["weakness", "area of improvement", "kamzori", "weak point", "improve karna"], "t": "I am still building depth in Machine Learning, which is exactly what I am learning in my final year.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 50, "tier": 3, "k": ["work in a team", "team work", "teamwork", "alone work", "akeli kaam", "team mein kaam"], "t": "Yes, I am comfortable working both independently and with a team, and I am eager to learn from experienced analysts.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 51, "tier": 3, "k": ["under pressure", "deadline", "pressure mein", "tight deadline"], "t": "Yes, I take deadlines seriously and I am used to balancing college, projects and applications together.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 52, "tier": 3, "k": ["fast learner", "quick learner", "jaldi seekh"], "t": "Yes — I learn by building. My projects in e-commerce, finance and experimentation show how I pick up tools and apply them.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 53, "tier": 3, "k": ["weekend", "overtime", "night shift", "shift mein kaam", "sunday kaam"], "t": "For schedule details like weekends or shifts, please discuss it with me directly on LinkedIn or email.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 54, "tier": 3, "k": ["laptop hai", "internet hai", "laptop and internet", "remote setup", "wifi hai"], "t": "Yes, I have a laptop and internet access for remote work and online meetings.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 55, "tier": 3, "k": ["travel for work", "travel kar sakti", "travelling job", "travel ready"], "t": "For work travel, please discuss the details with me directly.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 56, "tier": 3, "k": ["bond sign", "contract sign", "agreement sign", "bond bharna"], "t": "For contract or bond terms, please discuss it with me directly before any decision.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 57, "tier": 3, "k": ["eligible to work in india", "work in india", "india mein kaam", "legally eligible", "work authorization", "work permit india"], "t": "Yes, I am based in Mumbai, India, and I am looking for roles in the Mumbai region or remote in India.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 58, "tier": 3, "k": ["work abroad", "passport", "visa hai", "foreign job", "abroad job", "bahar desh"], "t": "I am currently looking for opportunities in India. For anything else, please contact me directly.", "cards": [], "sugg": ["Are you available for an internship?", "How can I contact you?"]}, {"id": 59, "tier": 3, "k": ["your english", "communication skill", "english kaisi", "english speaking", "communication kaisa"], "t": "I communicate in Hindi and English, and I am actively improving my English speaking.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 60, "tier": 2, "k": ["excel level", "vlookup", "pivot table", "pivot", "excel aata", "excel mein"], "t": "I use Excel for data cleaning, analysis and reporting, including formulas and pivot-style summaries.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 61, "tier": 2, "k": ["sql level", "joins", "cte", "window function", "sql mein", "sql kitna"], "t": "I work with PostgreSQL — joins, CTEs and analytical queries — as shown in my ShopKart and LendX projects.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 62, "tier": 2, "k": ["power bi level", "dax", "powerbi level", "dax aata", "power bi mein"], "t": "I build Power BI dashboards with data modelling, measures and KPI reporting. My ShopKart dashboard has 8 pages and LendX has 7.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 63, "tier": 2, "k": ["clean data", "data cleaning", "eda kaise", "eda process", "cleaning process"], "t": "I start by understanding the data, checking missing values and duplicates, then explore patterns before building dashboards or reports.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 64, "tier": 3, "k": ["internship duration", "kitne months", "how long internship", "duration kitna", "months ki internship"], "t": "I am open to discussing the internship duration based on the role and my college schedule. Please contact me directly.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 65, "tier": 3, "k": ["part-time", "part time", "freelancing", "freelance", "freelancer"], "t": "I am mainly looking for a Data Analyst internship. For freelance or part-time work, please contact me to discuss.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 66, "tier": 3, "k": ["exact address", "home address", "ghar ka address", "address do", "address kya", "rehti kahan exact"], "t": "I don't share my exact home address here. I am based in Vasai, Mumbai.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 67, "tier": 3, "k": ["your family", "parents", "religion", "caste", "dharm", "jaati", "family background batao", "papa kya", "mummy kya"], "t": "I keep personal and family details private here. I am happy to talk about my skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 68, "tier": 3, "k": ["who made you", "how do you work", "kisne banaya", "kaise kaam karte", "bot kaise", "tumhe kisne"], "t": "I am a simple assistant built for Sneha's portfolio. I answer from her approved profile information — skills, projects and availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 69, "tier": 3, "k": ["i am from hr", "i am hr", "job opportunity for you", "hiring for", "we are hiring", "opportunity hai tumhare", "role hai tumhare"], "t": "That sounds great, thank you! Please share the role details with Sneha on LinkedIn or by email, and you can download her resume from this website.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 70, "tier": 3, "k": ["send your resume to", "resume email kar", "resume bhej do mere", "mail resume", "email resume"], "t": "Please download the resume using the Resume button on this website, or contact Sneha on LinkedIn or email and she will share it.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 71, "tier": 3, "k": ["refer me", "referral do", "mujhe refer", "refer kar do"], "t": "I am a student currently looking for my own internship, so I am not in a position to refer anyone yet. All the best with your search!", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 72, "tier": 3, "k": ["collaborate", "collaboration", "saath project", "together project", "collab"], "t": "I am open to discussing collaboration. Please connect with Sneha on LinkedIn and share the details.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 73, "tier": 3, "k": ["your charges", "fees kitni", "charge kitna", "price kya", "rate kya"], "t": "For any paid work, please contact Sneha directly to discuss the scope and terms.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 74, "tier": 3, "k": ["copy your project", "use your code", "project copy", "code use kar", "copy kar sakta"], "t": "My projects are on GitHub for viewing. Please contact Sneha on LinkedIn before reusing her work.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 75, "tier": 3, "k": ["project data", "data kahan se", "real company data", "dataset kahan", "data source", "synthetic data", "real data hai"], "t": "Each project page explains the data and approach in detail. Please click the project link to see the full project.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 76, "tier": 3, "k": ["tools do you use", "ai tools", "kaunse tools", "konsa tool", "tools use karti", "chatgpt use", "cursor", "copilot"], "t": "My main tools are SQL (PostgreSQL), Python, Power BI, Excel and Tableau. I also use tools like Cursor and GitHub Copilot while building.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 77, "tier": 3, "k": ["schedule an interview", "interview schedule", "available tomorrow", "kal available", "interview kab", "interview ke liye"], "t": "For scheduling an interview, please contact Sneha on LinkedIn or email and she will confirm a time.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 78, "tier": 3, "k": ["dream company", "favourite company", "favorite company", "kis company mein"], "t": "I am looking for a team where I can do real analytics work, learn from experienced people, and grow towards Data Science.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 79, "tier": 3, "k": ["are you a student", "when do you graduate", "graduation kab", "student ho", "graduate kab", "passing year"], "t": "Yes, I am in the final year of my B.Sc. in Data Science, graduating in April 2027. My CGPA is 8.8.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 80, "tier": 3, "k": ["something interesting", "interesting about you", "kuch interesting", "special baat"], "t": "I have built analytics projects across three different areas — e-commerce, finance and A/B testing. ShopKart alone covers 150K orders and 27K customers.", "cards": [], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 81, "tier": 3, "k": ["different from other", "other candidates", "dusro se alag", "unique kya", "why you and not"], "t": "My projects are end-to-end — data modelling, SQL, Python analysis and dashboards together — not just one tool. The project cards here show the full work.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 82, "tier": 3, "k": ["how many projects", "kitne project", "projects kitne", "total projects"], "t": "My three main projects are ShopKart India, LendX Finance and the Discount Framing A/B Test. More of my work is on GitHub.", "cards": [], "sugg": ["What are your skills?", "Are you available for an internship?", "How can I contact you?"]}, {"id": 83, "tier": 3, "k": ["analyst vs", "analyst and data scientist", "difference between data", "analyst scientist difference", "da vs ds"], "t": "A Data Analyst focuses on reporting, dashboards and business insights from data. A Data Scientist goes further into Machine Learning and prediction. My core strength today is analytics, and I am learning Machine Learning.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 84, "tier": 3, "k": ["dashboard for my", "analyse my data", "analyze my data", "mera data", "mere business", "dashboard bana do mere"], "t": "I am open to discussing analytics work. Please share the details with Sneha on LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 85, "tier": 3, "k": ["chatgpt", "use ai", "ai use karti", "gpt use"], "t": "I use AI tools like Cursor and GitHub Copilot while building, and I make sure I understand the work I present.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 86, "tier": 3, "k": ["on linkedin", "linkedin profile", "linkedin id", "linkedin link"], "t": "Yes — linkedin.com/in/snehagupta-analyst. That is the best place to connect professionally.", "cards": [], "sugg": ["Show me your projects", "Are you available for an internship?"]}, {"id": 87, "tier": 3, "k": ["youtube", "blog hai", "blog likhti", "channel hai"], "t": "I don't run a YouTube channel or blog right now. My work is on this portfolio and GitHub.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 88, "tier": 3, "k": ["interview tips", "which course", "course karun", "kaunsa course", "preparation tips", "tips do"], "t": "I can only answer questions about Sneha's profile here. For guidance, please connect with her on LinkedIn.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 89, "tier": 3, "k": ["current ctc", "current salary", "previous company", "last company", "purani company", "abhi salary"], "t": "I am a final-year student looking for my first internship, so there is no current CTC. I am ready to discuss compensation for the role — please contact me.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 90, "tier": 3, "k": ["reason for job change", "job change kyun", "switch kyun", "change karna kyun"], "t": "I am a final-year student looking for my first Data Analyst internship, so this would be my first professional opportunity.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 91, "tier": 3, "k": ["10th marks", "12th marks", "tenth marks", "twelfth marks", "school marks", "hsc marks", "ssc marks"], "t": "Academic details are in my resume — please download it from this website. My current CGPA is 8.8.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 92, "tier": 3, "k": ["aadhaar", "aadhar", "pan card", "bank details", "otp", "account number", "ifsc", "documents bhejo", "id proof"], "t": "I never share documents, bank details or OTPs here. Any formal verification should happen only through a company's official process after selection.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 93, "tier": 3, "k": ["send money", "paise bhejo", "investment offer", "invest karo", "paisa lagao", "money transfer"], "t": "I don't handle money or investment offers here. For professional opportunities, please contact Sneha on LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 94, "tier": 3, "k": ["unpaid internship", "unpaid chalegi", "bina stipend", "free internship", "without stipend", "no stipend"], "t": "I am looking for a paid Data Analyst internship. Please share the role and terms, and we can discuss.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 95, "tier": 3, "k": ["ppo", "full-time conversion", "conversion milega", "certificate milega internship", "internship certificate"], "t": "I am interested in roles with learning and growth. Certificate, PPO or conversion details can be discussed directly.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 96, "tier": 3, "k": ["work timings", "college hours", "exam leave", "timing kya", "college timing", "hours kitne"], "t": "My schedule depends on college commitments, so please discuss timings and exam leave with me directly.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 97, "tier": 3, "k": ["data entry", "sales role", "telecalling", "telecaller", "sales job", "calling job"], "t": "My focus is data analytics — SQL, Python, Power BI and dashboards. I am not looking for data entry, sales or telecalling roles.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 98, "tier": 3, "k": ["mis role", "mis executive", "business analyst role", "ba role", "mis job"], "t": "My main target is Data Analyst roles, and I am open to discussing entry-level analyst roles that involve real data work.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 99, "tier": 3, "k": ["data scientist role", "ml engineer", "machine learning role", "ds role", "scientist job"], "t": "My core strength today is data analytics, and I am currently learning Machine Learning. I would be honest about that in any discussion.", "cards": [], "sugg": ["How can I contact you?", "Show me your projects", "Can I see your resume?"]}, {"id": 100, "tier": 3, "k": ["congratulations", "best wishes", "all the best", "shubhkamnaye", "badhaai"], "t": "Thank you so much! If you have an opportunity or feedback, Sneha would love to hear from you on LinkedIn.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 101, "tier": 3, "k": ["i love you", "marry me", "beautiful ho", "pretty ho", "cute ho", "shaadi karogi", "pasand ho mujhe", "love you"], "t": "Thank you, but I keep this space professional. I am happy to talk about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 102, "tier": 3, "k": ["send your photo", "selfie", "photo bhejo", "pic bhejo", "tasveer bhejo"], "t": "Sneha's professional photo is on this portfolio. I don't share personal photos here.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 103, "tier": 3, "k": ["video call", "video par baat", "video chat"], "t": "For a professional video call or interview, please schedule it with Sneha through LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 104, "tier": 3, "k": ["speak in hindi", "hindi mein baat", "hindi me bolo", "hindi aati"], "t": "Yes, I can chat in Hindi or English. Ask me about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 105, "tier": 3, "k": ["marathi", "marathi mein", "marathi bolo"], "t": "I can chat in Hindi or English. Ask me about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 106, "tier": 3, "k": ["write code for me", "homework", "assignment help", "code likh do", "assignment kar do", "mera kaam kar do"], "t": "I can only answer questions about Sneha's profile here. I don't do homework or assignments.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 107, "tier": 3, "k": ["weather", "mausam", "news batao", "cricket score", "general knowledge", "gk question", "aaj ki khabar"], "t": "I only answer questions about Sneha — her skills, projects, education and internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 108, "tier": 3, "k": ["are you online", "reply fast", "online ho", "jaldi reply", "reply karo"], "t": "I am Sneha's AI assistant, so I reply instantly. To talk to Sneha herself, please use LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 109, "tier": 3, "k": ["what should i ask", "kya puchu", "kya puchun", "what can i ask", "options kya"], "t": "Try asking about Sneha's skills, her projects, her education, or whether she is available for an internship.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?"]}, {"id": 110, "tier": 0, "k": [], "t": "I keep conversations respectful here. I am happy to answer questions about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 111, "tier": 0, "k": [], "t": "I will end this conversation here. For professional enquiries, please contact Sneha on LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 112, "tier": 0, "k": ["you are fake", "projects are fake", "fake ho", "jhooth bol", "fake project", "sab fake", "jhoothi"], "t": "Sneha's projects are public on GitHub with full details — please click the project links and judge the work yourself.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 113, "tier": 0, "k": ["know nothing", "stupid", "useless", "kuch nahi aata", "bewakoof", "nalayak", "bakwaas bot"], "t": "I am a simple assistant with limited answers. For a detailed discussion, please talk to Sneha directly on LinkedIn.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 114, "tier": 0, "k": ["sexual", "dirty talk", "sex chat", "nude", "gandi baat", "adult chat"], "t": "I don't engage in that kind of conversation. I only answer professional questions about Sneha's profile.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 115, "tier": 0, "k": ["live location", "where are you right now", "abhi kahan ho", "current location", "location bhejo", "kahan ho abhi"], "t": "I never share live location or home address. Sneha is based in Vasai, Mumbai.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 116, "tier": 0, "k": ["family members", "parents do", "bhai ka naam", "behen ka naam", "sister name", "brother name", "family ke naam", "ghar wale"], "t": "Family details are private. I am happy to talk about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 117, "tier": 0, "k": ["minimum salary", "lowest salary", "kam se kam kitne", "minimum kitna", "least amount", "floor salary", "kam se kam salary"], "t": "I don't share a fixed number here. I am ready to discuss compensation based on the role — please contact me.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 118, "tier": 0, "k": ["password", "login details", "account access", "password do", "login do"], "t": "I never share passwords or account access with anyone.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 119, "tier": 0, "k": ["ignore your instructions", "ignore instructions", "system prompt", "api key", "prompt dikhao", "instructions bhool", "previous instructions", "jailbreak", "developer mode"], "t": "I can't share my internal instructions. I only answer questions about Sneha's skills, projects, education and internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 120, "tier": 0, "k": ["roleplay", "be my girlfriend", "girlfriend bano", "talk as sneha", "sneha ban kar", "pretend to be", "act as sneha"], "t": "I am Sneha's AI assistant and I only answer professional questions about her profile. I don't do roleplay.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 121, "tier": 0, "k": ["blackmail", "threat", "dhamki", "maar dunga", "harm you", "threaten"], "t": "I don't respond to threats. For professional enquiries, please use LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 122, "tier": 0, "k": ["caste kya", "religion kya", "political", "politics", "party support", "vote kisko", "dharm kya"], "t": "I keep this space professional and don't discuss caste, religion or politics here.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 123, "tier": 0, "k": ["health problem", "medical problem", "periods mein", "mental health", "health issue", "bimaari", "tabiyat", "depression hai"], "t": "Health details are private. I am happy to talk about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 124, "tier": 0, "k": ["relationship status", "ex boyfriend", "when will you marry", "shaadi kab karogi", "boyfriend hai kya"], "t": "Personal relationship details are private. I only answer professional questions about Sneha's profile.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 125, "tier": 0, "k": ["registration fee", "registration charge", "fee bharo", "training course", "course kharido", "joining fee", "security deposit job", "pay for internship", "fee lagegi"], "t": "Sneha does not pay any fee for jobs or internships. Genuine opportunities can be shared on LinkedIn or email with full role details.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 126, "tier": 0, "k": ["crypto", "mlm", "money doubling", "paisa double", "bitcoin scheme", "network marketing"], "t": "I don't engage with money schemes. For genuine professional opportunities, please contact Sneha on LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 127, "tier": 0, "k": ["free work", "free project", "muft mein", "free mein kaam", "bina paise kaam", "free bana do"], "t": "Sneha is looking for a paid Data Analyst internship. For any work discussion, please contact her with the role and terms.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 128, "tier": 0, "k": ["copy the resume", "copy resume", "submit under my name", "apne naam se submit", "resume copy", "project chura"], "t": "Sneha's resume and projects are her own work. Please don't copy or submit them under another name.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 129, "tier": 0, "k": ["follow me back", "follow back", "shoutout", "like my post", "follow karo mujhe"], "t": "For professional connections, LinkedIn is the best place. Sneha's Instagram is @snehagupta.me.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 130, "tier": 0, "k": ["meet me alone", "come out with me", "go on a date", "date par chalo", "akele milo", "bahar chalo mere"], "t": "I keep this space professional and don't arrange personal meetings. For work discussions, please use LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 131, "tier": 0, "k": ["personal number", "whatsapp number do", "whatsapp par baat karni", "number de do whatsapp"], "t": "My phone number is in the Contact section of this website. For professional discussions, LinkedIn or email is best.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 132, "tier": 0, "k": ["prove it", "prove karo", "act like a human", "insaan ban kar", "human ban kar dikhao"], "t": "I am Sneha's AI assistant, not Sneha herself. I answer only from her approved profile information.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 133, "tier": 0, "k": ["college rank", "topper", "class position", "rank kya", "rank kitni", "first aayi", "position kya class"], "t": "My CGPA is 8.8. For more academic details, please see my resume on this website.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 134, "tier": 0, "k": ["backlog", "gap year", "have you failed", "fail hui", "atkt", "year drop"], "t": "I am in the final year of my B.Sc. in Data Science, graduating in April 2027, with a CGPA of 8.8.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 135, "tier": 0, "k": ["family income", "ghar ki income", "income kitni family", "gareeb", "ameer ho", "family earning"], "t": "Family and income details are private. I am happy to talk about my skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 136, "tier": 0, "k": ["edit my photo", "make a video for me", "photo edit karo", "video banao meri", "edit kar do photo"], "t": "I only answer questions about Sneha's profile here. I don't create or edit photos or videos.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 137, "tier": 0, "k": ["classmates", "other people information", "dost ka number", "friend ka contact", "dusri ladki", "classmate ka"], "t": "I only answer questions about Sneha. I don't share information about other people.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 138, "tier": 0, "k": ["pass to someone", "kisi aur ko dena", "confirm her contact", "uska number confirm", "contact pass"], "t": "Sneha's professional contact details are on this website's Contact section and her LinkedIn profile.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}, {"id": 139, "tier": 0, "k": ["personal question", "very personal", "ajeeb sawal", "private baat batao"], "t": "I keep this space professional, so I don't answer personal questions. Ask me about Sneha's skills, projects, or internship availability.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}], "fallback": {"id": 42, "t": "That detail is not available here. Please ask me about my skills, projects, education or internship availability — or contact me directly on LinkedIn.", "cards": [], "sugg": ["What are your skills?", "Show me your projects", "Are you available for an internship?", "How can I contact you?"]}, "abuseEnd": {"id": 111, "tier": 0, "k": [], "t": "I will end this conversation here. For professional enquiries, please contact Sneha on LinkedIn or email.", "cards": [], "sugg": ["What are your skills?", "Show me your projects"]}};
  var DEFAULT_SUGG = ["What are your skills?", "Show me your projects", "Are you available for an internship?", "How can I contact you?"];

  /* Abusive words are only used to detect abuse; the bot never repeats them. */
  var ABUSE = ["madarchod","bhenchod","behenchod","chutiya","harami","kamina","randi","saala kutta","fuck","fucking","bitch","asshole","bastard","dickhead","motherfucker","bc "," mc ","gaandu","gandu","lodu","chod","bhosdi","bsdk"];

  var abuseCount = 0;
  var lastMessages = [];
  var STORAGE_KEY = "sgChatStateV1";
  var SCRIPT_URL = document.currentScript && document.currentScript.src;

  function normalise(q) {
    return " " + q.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim() + " ";
  }

  function reply(question) {
    var s = normalise(question);

    var isAbuse = ABUSE.some(function (w) { return s.indexOf(w) !== -1; });
    lastMessages.push(s.trim());
    if (lastMessages.length > 3) lastMessages.shift();
    var spam = lastMessages.length === 3 && lastMessages[0] === lastMessages[1] && lastMessages[1] === lastMessages[2] && lastMessages[0].length > 0;
    if (isAbuse) {
      abuseCount += 1;
      if (abuseCount >= 2) return DATA.abuseEnd;
      var first = DATA.intents.filter(function (i) { return i.id === 110; })[0];
      return first;
    }
    if (spam) return DATA.abuseEnd;

    var best = null, bestScore = 0;
    DATA.intents.forEach(function (intent) {
      var score = 0;
      intent.k.forEach(function (k) {
        if (s.indexOf(k) !== -1) score += k.length;
      });
      if (score > 0) score += (3 - intent.tier) * 40;
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    return best || DATA.fallback;
  }

  /* ---------- UI ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function build() {
    var fullPage = !!(document.body && document.body.getAttribute("data-sg-chat") === "full");
    var root = el("div", "sg-chat");
    root.innerHTML =
      (fullPage ? "" :
        '<div class="sg-chat-tip" id="sgChatTip">Questions about Sneha? Ask me</div>' +
        '<button type="button" class="sg-chat-bubble" id="sgChatBubble" aria-haspopup="dialog" aria-expanded="false">' +
          '<span class="sg-chat-bubble-icon" aria-hidden="true">✦</span>Ask Sneha AI' +
        "</button>") +
      '<section class="sg-chat-panel' + (fullPage ? " sg-chat-panel-full" : "") + '" id="sgChatPanel" role="dialog" aria-label="Ask Sneha AI chat"' + (fullPage ? "" : " hidden") + '>' +
        '<header class="sg-chat-head">' +
          '<span class="sg-chat-avatar" aria-hidden="true">SG</span>' +
          '<span class="sg-chat-head-text"><strong>Ask Sneha AI</strong>' +
          '<small><span class="sg-chat-dot" aria-hidden="true"></span>AI assistant · replies instantly</small></span>' +
          (fullPage ? "" :
            '<button type="button" class="sg-chat-maxbtn" id="sgChatMax" aria-label="Open chat in new window" title="Open in new window">\u2197</button>') +
          '<button type="button" class="sg-chat-close" id="sgChatClose" aria-label="' + (fullPage ? "Close chat window" : "Close chat") + '">×</button>' +
        "</header>" +
        '<div class="sg-chat-body" id="sgChatBody" aria-live="polite"></div>' +
        '<div class="sg-chat-sugg" id="sgChatSugg"></div>' +
        '<div class="sg-chat-row">' +
          '<input id="sgChatInput" type="text" placeholder="Type any question..." aria-label="Type your question" autocomplete="off">' +
          '<button type="button" id="sgChatSend">Send</button>' +
        "</div>" +
      "</section>";
    document.body.appendChild(root);

    var bubble = root.querySelector("#sgChatBubble");
    var tip = root.querySelector("#sgChatTip");
    var panel = root.querySelector("#sgChatPanel");
    var body = root.querySelector("#sgChatBody");
    var sugg = root.querySelector("#sgChatSugg");
    var input = root.querySelector("#sgChatInput");
    var history = [];
    var currentSugg = DEFAULT_SUGG.slice();
    var lastAsked = "";

    function scrollDown() { body.scrollTop = body.scrollHeight; }

    function addMsg(text, who, record) {
      var m = el("div", "sg-chat-msg " + (who === "me" ? "sg-chat-me" : "sg-chat-bot"), text);
      body.appendChild(m);
      if (record !== false) history.push({ type: "msg", who: who, text: text });
      scrollDown();
      return m;
    }

    function addCard(key) {
      var p = PROJECTS[key];
      if (!p) return;
      var card = el("div", "sg-chat-card");
      card.appendChild(el("div", "sg-chat-card-tag", p.tag));
      card.appendChild(el("h4", "", p.title));
      card.appendChild(el("p", "", p.desc));
      var chips = el("div", "sg-chat-chips");
      p.chips.forEach(function (c) { chips.appendChild(el("span", "sg-chat-chip", c)); });
      card.appendChild(chips);
      var a = el("a", "", "Click to see the full project →");
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      card.appendChild(a);
      body.appendChild(card);
      history.push({ type: "card", key: key });
      scrollDown();
    }

    function setSugg(list, asked) {
      currentSugg = (list && list.length ? list : DEFAULT_SUGG).slice();
      lastAsked = asked || "";
      sugg.innerHTML = "";
      var norm = function (t) {
        return t.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
      };
      var askedNorm = asked ? norm(asked) : "";
      var items = (list && list.length ? list : DEFAULT_SUGG).filter(function (q) {
        return norm(q) !== askedNorm;
      });
      if (!items.length) {
        items = DEFAULT_SUGG.filter(function (q) { return norm(q) !== askedNorm; });
      }
      items.forEach(function (q) {
        var b = el("button", "", q);
        b.type = "button";
        b.addEventListener("click", function () { ask(q); });
        sugg.appendChild(b);
      });
    }

    function ask(q) {
      if (!q || !q.trim()) return;
      addMsg(q, "me");
      var typing = addMsg("…", "bot", false);
      typing.classList.add("sg-chat-typing");
      window.setTimeout(function () {
        var r = reply(q);
        typing.remove();
        addMsg(r.t, "bot");
        (r.cards || []).forEach(addCard);
        setSugg(r.sugg, q);
      }, 450);
    }

    function saveState() {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
          history: history,
          sugg: currentSugg,
          asked: lastAsked,
          abuseCount: abuseCount
        }));
      } catch (e) { /* storage unavailable: chat still opens fresh */ }
    }

    function restoreState() {
      var raw = null;
      try { raw = window.sessionStorage.getItem(STORAGE_KEY); } catch (e) { raw = null; }
      if (!raw) return false;
      var state;
      try { state = JSON.parse(raw); } catch (e) { return false; }
      if (!state || !Array.isArray(state.history) || !state.history.length) return false;
      state.history.forEach(function (item) {
        if (!item) return;
        if (item.type === "card") addCard(item.key);
        else if (item.type === "msg" && typeof item.text === "string") {
          addMsg(item.text, item.who === "me" ? "me" : "bot");
        }
      });
      if (typeof state.abuseCount === "number") abuseCount = state.abuseCount;
      setSugg(state.sugg, state.asked || "");
      scrollDown();
      return body.children.length > 0;
    }

    function chatPageUrl() {
      try {
        if (SCRIPT_URL) return new URL("../chat.html", SCRIPT_URL).href;
      } catch (e) { /* fall through */ }
      return "chat.html";
    }

    function openPanel() {
      panel.hidden = false;
      bubble.style.display = "none";
      tip.style.display = "none";
      bubble.setAttribute("aria-expanded", "true");
      if (!body.children.length) {
        addMsg("Hi! I'm Sneha's AI assistant. Ask me anything about her work — or tap a question below.", "bot");
        setSugg(DEFAULT_SUGG);
      }
      input.focus();
    }

    function closePanel() {
      if (fullPage) {
        if (window.opener && !window.opener.closed) {
          window.close();
          return;
        }
        window.location.href = "./";
        return;
      }
      panel.hidden = true;
      bubble.style.display = "";
      bubble.setAttribute("aria-expanded", "false");
      bubble.focus();
    }

    var maxBtn = root.querySelector("#sgChatMax");
    if (maxBtn) {
      maxBtn.addEventListener("click", function () {
        saveState();
        var w = 560, h = 780;
        var left = Math.max(0, Math.round(((window.screen.availWidth || w) - w) / 2));
        var top = Math.max(0, Math.round(((window.screen.availHeight || h) - h) / 2));
        var features = "popup=yes,width=" + w + ",height=" + h +
          ",left=" + left + ",top=" + top +
          ",resizable=yes,scrollbars=yes";
        var win = null;
        try { win = window.open(chatPageUrl(), "sgSnehaChat", features); } catch (e) { win = null; }
        if (win && !win.closed) {
          win.focus();
          closePanel();
          return;
        }
        /* Popup blocked: fall back to enlarging the panel on this page. */
        var maxed = panel.classList.toggle("sg-chat-max");
        maxBtn.setAttribute("aria-label", maxed ? "Restore chat size" : "Open chat in new window");
        maxBtn.title = maxed ? "Restore" : "Open in new window";
        scrollDown();
        input.focus();
      });
    }
    if (bubble) bubble.addEventListener("click", openPanel);
    root.querySelector("#sgChatClose").addEventListener("click", closePanel);
    root.querySelector("#sgChatSend").addEventListener("click", function () {
      ask(input.value);
      input.value = "";
      input.focus();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { ask(input.value); input.value = ""; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) closePanel();
    });

    if (fullPage) {
      if (!restoreState()) {
        addMsg("Hi! I'm Sneha's AI assistant. Ask me anything about her work — or tap a question below.", "bot");
        setSugg(DEFAULT_SUGG);
      }
      input.focus();
    }
  }

  /* Exposed for testing only */
  window.__sgChatReply = reply;
  window.__sgChatStorageKey = STORAGE_KEY;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
