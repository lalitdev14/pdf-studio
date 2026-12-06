/* MSIS page content. Edit these lists to update the page.
   Empty lists (ALUMNI, STUDENTS, RECOGNITION) render as placeholders. */

// ---------- Data (from the current MSIS page) ----------
var ITP_URL = "itp.html";
var courses = [
  {code:"COR1-GB.1302",name:"Leadership in Organizations",school:"stern",topic:"Business core"},
  {code:"COR1-GB.1303",name:"Firms and Markets",school:"stern",topic:"Business core"},
  {code:"COR1-GB.1305",name:"Statistics & Data Analysis",school:"stern",topic:"Data & AI"},
  {code:"COR1-GB.1306",name:"Financial Accounting & Reporting",school:"stern",topic:"Finance"},
  {code:"COR1-GB.2310",name:"Marketing",school:"stern",topic:"Business core"},
  {code:"COR1-GB.2311",name:"Foundations of Finance",school:"stern",topic:"Finance"},
  {code:"COR1-GB.2314",name:"Operations Management",school:"stern",topic:"Business core"},
  {code:"TECH-GB.2364",name:"Robo Advisors & Systematic Trading",school:"stern",topic:"Finance"},
  {code:"TECH-GB.3322",name:"Design and Development of Web and Mobile Applications",school:"stern",topic:"Software & systems"},
  {code:"TECH-GB.3336",name:"Data Science and AI for Business: Managerial",school:"stern",topic:"Data & AI"},
  {code:"TECH-GB.2348",name:"Dealing with Data",school:"stern",topic:"Data & AI"},
  {code:"TECH-GB.8850",name:"Financial Information Systems",school:"stern",topic:"Finance"},
  {code:"CSCI-GA.1170",name:"Fundamental Algorithms",school:"courant",topic:"CS foundations",required:true},
  {code:"CSCI-GA.2262",name:"Data Communications and Networks",school:"courant",topic:"Software & systems"},
  {code:"CSCI-GA.2250",name:"Operating Systems",school:"courant",topic:"Software & systems"},
  {code:"CSCI-GA.2433",name:"Database Systems",school:"courant",topic:"Data & AI"},
  {code:"CSCI-GA.3812",name:"Innovative Technology Projects",school:"courant",topic:"Capstone",capstone:true},
  {code:"CSCI-GA.3210",name:"Introduction to Cryptography",school:"courant",topic:"CS foundations"},
  {code:"CSCI-GA.2590",name:"Natural Language Processing",school:"courant",topic:"Data & AI"}
];

// ---------- Requirements breakdown (Stern / Courant bar) ----------
// rows: [number of courses, what they are, detail]
var REQS = {
  all: {title:"How the 13 courses add up", intro:"39 credits in total, 3 credits per course unless noted.", rows:[
    ["5","Stern School of Business","Business core and technology courses"],
    ["5","Courant Computer Science","Algorithms, core systems and CS electives"],
    ["1","Innovative Technology Projects","The required CSCI-GA.3812 capstone"],
    ["2","Electives","From either CS or Stern. At most 21 credits can be taken at Stern."]]},
  stern: {title:"Stern School of Business", intro:"5 of the 13 courses.", rows:[
    ["2","General business core courses","6 credits"],
    ["3","Technology courses","9 credits from Stern's technology (TECH-GB) courses"]]},
  courant: {title:"Courant Computer Science", intro:"5 of the 13 courses.", rows:[
    ["1","Fundamental Algorithms","CSCI-GA.1170, required"],
    ["2","Core systems courses","Two of: Data Communications and Networks, Operating Systems, Database Systems"],
    ["2","CS electives","Computing in Finance (MATH-GA.2041) can count as one"]]}
};

// ---------- Alumni outcomes data ----------
// Fill these in with verified figures. Empty values render as placeholders.
var ALUMNI = {
  stats: [
    {value:"", label:"of graduates employed within six months"},
    {value:"", label:"median starting salary"},
    {value:"", label:"MSIS alumni worldwide"},
    {value:"", label:"of alumni working in New York City"}
  ],
  spotlights: [
    // Fields: name, year (graduation), title, company, quote, photo, linkedin. Only name is required.
    // {name:"Full name", year:"2024", title:"Product Manager", company:"Company", quote:"One or two sentences.", photo:"assets/images/alumni/full-name.jpg", linkedin:"https://www.linkedin.com/in/username"}
    {name:"Nishant Kumar", year:"2016", title:"Vice President, Digital Lending/Mortgages Products", company:"Morgan Stanley", photo:"assets/images/alumni/nishant-kumar.jpg", linkedin:"https://www.linkedin.com/in/nishantlinkedin/"}
  ]
};
var trends = [
  {area:"Enterprise & work",items:["AI agents make ROI a moving target","The back office runs itself"],rel:[["TECH-GB.3336","Data Science and AI for Business"],["CSCI-GA.2590","Natural Language Processing"],["COR1-GB.2314","Operations Management"]]},
  {area:"Finance & commerce",items:["Private becomes the new public","Stablecoins go corporate","The storefront disappears"],rel:[["TECH-GB.2364","Robo Advisors & Systematic Trading"],["TECH-GB.8850","Financial Information Systems"],["CSCI-GA.3210","Introduction to Cryptography"]]},
  {area:"Health & bio",items:["Healthcare puts voice AI to the test","Pharma's path to self-driving labs","The unbundling of employer health plans"],rel:[["CSCI-GA.2590","Natural Language Processing"],["TECH-GB.2348","Dealing with Data"],["COR1-GB.1305","Statistics & Data Analysis"]]},
  {area:"Industrial & national infrastructure",items:["Data centers become grid assets","Sovereign AI creates regional AI ecosystems","The commercial space race enters a new era","Defense AI startups mobilize for mass production"],rel:[["CSCI-GA.2262","Data Communications and Networks"],["CSCI-GA.2250","Operating Systems"],["CSCI-GA.2433","Database Systems"]]},
  {area:"Physical AI & robotics",items:["AI learns how the physical world works","Robots learn to work together"],rel:[["CSCI-GA.1170","Fundamental Algorithms"],["TECH-GB.3336","Data Science and AI for Business"],["COR1-GB.2314","Operations Management"]]}
];
// ---------- Faculty data ----------
// Add verified faculty here. Empty fields render as placeholders.
// Optional photo on any entry: photo:"assets/images/faculty/first-last.jpg"
var FACULTY = [
  {name:"Prof. Jean-Claude Franchitti", photo:"assets/images/faculty/jean-claude-franchitti.jpg", title:"Associate Director of Graduate Studies for the CS Master's program in Information Systems", school:"Courant", courses:[["CSCI-GA.3812 Innovative Technology Projects", ITP_URL]]}
];

// ---------- Internship companies (from the internship companies slide) ----------
var INTERNSHIPS = ["Amazon", "Amtrak", "Apple Inc.", "Archemy", "Audible Inc.", "Beacon Platform Inc.", "BGCCCI", "BMW North America LLC (BMW NA)", "ByteDance Inc.", "Cantor Fitzgerald", "Catalyzing Innovation", "Cboe Holdings", "Center for Biomedical Imaging, NYU Department of Radiology", "Coinbase, Inc.", "Colgate-Palmolive", "Data For the Common Good", "EP YAYING", "Evidenza", "Fauna Robotics Inc.", "Floma", "Gainey McKenna & Egleston", "GEICO", "Goldman Sachs", "Google", "Gradient LLC", "HighPoint Technologies, Inc.", "Howard University College of Medicine", "Hume.ai", "Indiglobe IT Solutions Inc.", "Intapp", "Interactive Brokers Group", "International Flavors & Fragrances (IFF)", "Intuitive Surgical", "Joyson Safety Systems", "JPMorgan Chase", "Kenco Group", "Kenco Logistics Group", "KFC Corporation", "KMC, Inc.", "Knaq Inc.", "Ladder Capital Corp", "Lenovo", "LIW Ironworks", "Machrotech LLC (Cahoot)", "Mamon11", "Maplyzer LLC", "Mavenir Systems, Inc.", "Memorial Sloan Kettering Cancer Center", "Microsoft Corporation", "Midea America Corp", "Monvik Info Solutions", "Moore Capital Management", "MultiPlan", "NBCUniversal Inc.", "Nethermind", "Nova XR", "NVIDIA Corporation", "NYU Langone Health", "PayPal", "Qualcomm", "Rally Sports Venture", "Ramp", "Renesas Electronics", "Retensa, LLC", "Salesforce", "Smartsheet, Inc.", "Snowflake Inc."];

// ---------- Current students directory ----------
// Add only students who agreed to be listed. linkedin: full profile URL.
// Fields: name (required), cohort, background, photo, linkedin.
// photo: path to an image file, e.g. "assets/images/students/jane-doe.jpg" (square, at least 200x200 px).
//        Leave it out to show the student's initials instead.
// linkedin: full public profile URL starting with https://www.linkedin.com/in/
var STUDENTS = [
  {name:"Lalit Dev Jakher", photo:"assets/images/students/lalit-dev-jakher.jpg", background:"Previously: Product Consultant", linkedin:"https://www.linkedin.com/in/lalit-dev-jakher-95b207155/"},
  // {name:"Jane Doe", cohort:"Fall 2026", background:"Previously: software engineer", photo:"assets/images/students/jane-doe.jpg", linkedin:"https://www.linkedin.com/in/janedoe"}
];
// ---------- Recognition data ----------
// Fill with published, linkable sources only. Empty lists render placeholders.
var RECOGNITION = {
  rankings: [
    // {headline:"#N in Category", source:"Publisher, Year", url:"https://..."}
  ],
  moreUrl: "",
  quotes: [
    // {quote:"What the analyst or publication said.", name:"Analyst name", org:"Firm or publication", url:"https://..."}
  ],
  highlights: [
    // {title:"Short title", text:"One sentence.", url:"https://...", image:"assets/images/recognition/short-title.jpg"}
  ]
};
var careers = [
  {key:"vendors",label:"Software vendors",roles:["Product manager","Requirements analyst","Programming team leader"]},
  {key:"it",label:"IT departments",roles:["CIO","VP of IT operations","Systems architect","Internal requirements analyst","Development team leader"]},
  {key:"consulting",label:"Consulting companies",roles:["Strategic technology consultant"]}
];
