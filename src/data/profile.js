export const SITE = 'https://www.hamsathul.com';

export const links = {
  email: 'haris@bluediamondme.com',
  linkedin: 'https://www.linkedin.com/in/hamsathul-haris/',
  github: 'https://github.com/hamsathul',
  instagram: 'https://instagram.com/hamsathul_haris/',
  facebook: 'https://facebook.com/hamsathul/',
};

// Shown large on the home page, in this order. `proof` is the one fact worth leading with.
export const featured = [
  { slug: 'pmt', proof: 'Used by 150+ people a day in 4 countries' },
  { slug: 'autocad-mcp', proof: '188 tools that let an AI assistant draft in AutoCAD' },
  { slug: 'tailorsync', proof: 'My own product, used by 50+ tailoring shops' },
  { slug: 'tawasul', proof: 'Winner, AgentEra AI Hackathon 2026' },
  { slug: 'aviation-trainer', proof: 'Take a jet engine apart in the browser' },
  { slug: 'shaheen', proof: 'Open source, built with a local AI model' },
];

export const services = [
  {
    title: 'AI platforms and business systems',
    text: 'I map the process with your team, then design, build, deploy and support the system. That covers ERPs, document AI, assistants that answer from your own records, and tools that let AI work safely inside software you already use.',
    examples: ['pmt', 'optimus-os', 'revit-mcp'],
  },
  {
    title: 'AI training for teams',
    text: 'I study how your finance, HR, legal or operations team works and write the course around those tasks. The test is whether people still use it a month later.',
    examples: ['zeta42-academy', 'python-foundations-lab'],
  },
  {
    title: 'Robotics and AI education',
    text: 'Technical evaluation, lab setup and curriculum from school to university, with the learning platform to run it.',
    examples: ['zeta42-robotics-academy', 'robolab-desktop', 'doodle-booth'],
  },
];

// Oldest first: the page follows the route from aviation to AI.
export const career = [
  { years: '2004 to 2008', role: 'Aeronautical engineering degree', place: 'Hindustan University, Chennai' },
  { years: '2009 to 2010', role: 'Technical intern, then technical assistant', place: 'Air India and Air Works, Mumbai', text: 'Maintenance records, work packages for major checks, and airworthiness directives.' },
  { years: '2010 to 2012', role: 'Air safety officer', place: 'Directorate General of Civil Aviation, India', text: 'Investigated aircraft accidents and incidents, and ran safety audits and surveillance inspections.' },
  { years: '2013 to 2017', role: 'Managing director', place: 'Blue Diamond Tailoring, Abu Dhabi', text: 'Ran the family abaya business and wrote its order-taking software. Centralising the workshop and purchasing cut costs by half.' },
  { years: '2017 to now', role: 'Founder and principal consultant', place: 'Blue Diamond Technology, Abu Dhabi', text: 'AI advice, system design and development. Clients keep the source code, documentation and test sets.', url: 'https://bluediamondme.com' },
  { years: '2025 to now', role: 'AI and digital transformation consultant', place: 'NCO, National Consulting Office for Engineering', text: "The engineer responsible for the firm's digital estate, from its 35-module ERP to AI inside AutoCAD and Revit." },
  { years: '2025 to now', role: 'Founder', place: 'TailorSync', text: 'A subscription system for tailoring and abaya shops, with a voice assistant and a 48-tool MCP server.', url: 'https://tailorsync.pro' },
  { years: '2026 to now', role: 'Principal consultant and technical head', place: 'ZETA42, Abu Dhabi', text: 'I lead what we build and teach in AI, robotics and embodied AI, and the technical evaluation behind each new project.', url: 'https://www.zeta42.com' },
];

export const awards = [
  { name: 'AgentEra AI Hackathon', result: 'Winner, 2026' },
  { name: 'Tariq Riaz Hackathon', result: 'Winner, 2024' },
  { name: 'Innovate with AI, Abu Dhabi Executive Office', result: 'Third place, 2024' },
  { name: 'InnovateX', result: 'Third place, 2024' },
];

export const training = [
  'Claude Partner Badge for Claude Code, Anthropic, 2026',
  'Building with the Claude API, Anthropic, 2026',
  'Model Context Protocol: Advanced Topics, Anthropic, 2026',
  'Computer programming, 42 Abu Dhabi, since 2022',
  'Postgraduate diploma in aviation law and air transport management, NALSAR, 2012',
];

const gh = 'https://github.com/hamsathul/';
export const earlier = [
  { name: 'RAMSA', text: 'Arabic teacher in a 3D classroom, built for the Falcon Hackathon', url: gh + 'ai_teacher' },
  { name: 'Moi App', text: 'Team entry for the InnovateX hackathon, with 3D scenes', url: 'https://moi-app.vercel.app/' },
  { name: 'Government services assistant', text: 'Entry for the Abu Dhabi Executive Office hackathon', url: gh + 'adeo_hackathon_frontend' },
  { name: 'Ignite AI', text: 'Chatbot that assesses students and suggests a career path' },
  { name: 'DocsChat', text: 'Ask questions about an uploaded document', url: gh + 'docs_chat' },
  { name: 'Skillbridge', text: 'Quiz that places you between founder and employee', url: gh + 'skillbridge' },
  { name: 'AI Mock Interviewer', text: 'Practice interviews with AI feedback', url: gh + 'AI_mock_Interviewer' },
  { name: "Mama's Choice", text: 'Catalogue site for an infant clothing brand', url: 'https://www.mamaschoice.in/' },
  { name: 'Focus Technolab', text: 'Site for a training and software company', url: 'https://www.focustechnolab.com/' },
  { name: 'Tekloom', text: 'Site for a software company', url: 'https://tekloom.com/' },
  { name: 'E-Janamaithri', text: 'Complaint and case tracking for a police department' },
  { name: 'ERP with point of sale', text: 'Shop system in Laravel', url: gh + 'pos_laravel' },
  { name: 'ProShop', text: 'Electronics shop on the MERN stack' },
  { name: 'Recipe API', text: 'Django REST API', url: gh + 'recipe-app-api' },
  { name: 'Django blog', text: 'Blog with accounts', url: gh + 'blogapp_django' },
  { name: 'Next.js dashboard', text: 'Invoices on Postgres', url: gh + 'nextjs_dashboard' },
];

export const school42 = [
  { name: 'ft_transcendence', text: 'Online Pong and tic-tac-toe with monitoring' },
  { name: 'ft_irc', text: 'IRC server in C++' },
  { name: 'Inception', text: 'Multi-container infrastructure in Docker', url: gh + 'inception' },
  { name: 'cub3D', text: 'Raycast 3D maze in C', url: 'https://github.com/samiyazbr/Cub3D' },
  { name: 'minishell', text: 'A small Bash in C', url: gh + 'minishell' },
  { name: 'Philosophers', text: 'Threads and processes', url: gh + 'philosophers' },
  { name: 'pipex', text: 'Pipes and redirection', url: gh + 'pipex' },
  { name: 'C++ modules', text: 'C++ from the ground up', url: gh + 'cpp_modules' },
  { name: 'FdF', text: 'Wireframe landscapes' },
  { name: 'push_swap', text: 'Sorting with two stacks' },
  { name: 'libft, ft_printf and get_next_line', text: 'Rewriting the C basics' },
];
