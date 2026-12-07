const internships = [
  {role:'Frontend Developer Intern',company:'PixelWorks Studio',category:'Development',mode:'Remote',duration:'1–2 months',type:'Unpaid',skills:'HTML · CSS · JavaScript',initials:'PW'},
  {role:'Full Stack Developer Intern',company:'CodeNest Labs',category:'Development',mode:'Hybrid',duration:'2 months',type:'Unpaid',skills:'React · Node.js · MongoDB',initials:'CN'},
  {role:'UI/UX Design Intern',company:'Northstar Creative',category:'Design',mode:'Remote',duration:'1 month',type:'Project-based',skills:'Figma · Wireframes · UI',initials:'NC'},
  {role:'Data Analyst Intern',company:'InsightBridge',category:'Data',mode:'On-site',duration:'3 months',type:'Unpaid',skills:'Excel · SQL · Power BI',initials:'IB'},
  {role:'Web Developer Intern',company:'BrightByte Tech',category:'Development',mode:'Remote',duration:'1 month',type:'Unpaid',skills:'HTML · CSS · JavaScript',initials:'BB'},
  {role:'Digital Marketing Intern',company:'GrowMint Media',category:'Marketing',mode:'Hybrid',duration:'2 months',type:'Project-based',skills:'SEO · Content · Analytics',initials:'GM'}
];
const grid = document.getElementById('job-grid');
const search = document.getElementById('search');
const category = document.getElementById('category');
const workMode = document.getElementById('work-mode');
const count = document.getElementById('result-count');
const empty = document.getElementById('empty-state');

function renderInternships(){
  const term = search.value.trim().toLowerCase();
  const filtered = internships.filter(job => {
    const matchesTerm = `${job.role} ${job.company} ${job.skills} ${job.category}`.toLowerCase().includes(term);
    const matchesCategory = category.value === 'all' || job.category === category.value;
    const matchesMode = workMode.value === 'all' || job.mode === workMode.value;
    return matchesTerm && matchesCategory && matchesMode;
  });
  count.textContent = filtered.length;
  empty.hidden = filtered.length !== 0;
  grid.innerHTML = filtered.map(job => `
    <article class="job-card">
      <div class="card-top"><div class="company-logo" aria-hidden="true">${job.initials}</div><span class="badge">${job.mode}</span></div>
      <h3>${job.role}</h3><p class="company">${job.company}</p>
      <div class="meta"><span>${job.category}</span><span>${job.type}</span><span>${job.skills}</span></div>
      <div class="card-bottom"><span class="duration">◷ ${job.duration}</span><a class="apply-link" href="mailto:careers@example.com?subject=Internship%20enquiry" aria-label="Email to enquire about ${job.role}">Enquire ↗</a></div>
    </article>`).join('');
}
[search, category, workMode].forEach(control => control.addEventListener('input', renderInternships));
document.getElementById('year').textContent = new Date().getFullYear();
renderInternships();
