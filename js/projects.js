const workbook = {
  title: 'eDJW — Electronic Design Justification Workbook',
  status: 'Frontend complete · Backend and AI integration in development',
  stack: ['React','JavaScript','CSS','Massachusetts Design System','Vite'],
  description: 'I built a React frontend that turns spreadsheet-based reviews into interactive forms. Reusable components collect structured data, keep each facility’s answers separate and save drafts in the browser. I’m developing the backend and AI integration. Automated validation, retrieval of relevant standards and AI-assisted evaluation are planned.',
  screens: [], // Approved images only, e.g. {src: 'img/overview.webp', label: 'Project overview'}
  steps: [
    ['Project overview','Record the project number, location, purpose and need. Attach a locus map and facility photos.'],
    ['Facility information','Add facilities and switch between them to maintain separate worksheet answers.'],
    ['Controlling criteria','Review the criteria summary and open individual worksheets for a closer look.'],
    ['Design & target speed','Compare seven factors, document the reasoning and tally considerations for the lower or higher speed range.'],
    ['Design justification','Enter dimensions and supporting notes in worksheets for lane width, shoulders and other criteria. Save a draft in the current browser.']
  ],
  planned: 'Python, FastAPI, PostgreSQL, pgvector and large language model APIs. Retrieval-augmented generation would bring relevant standards and past justifications into reviews. Further plans include centralized storage, role-based access, approval workflows and document export.'
};
const projects = [
  {title:'Amazon Clone', image:'img/amazon.webp', stack:['React','Vite','Firebase','Material UI'],
   description:'A storefront for browsing product categories, examining individual products and managing a shopping cart.',
   demo:'https://ubiquitous-concha-b763de.netlify.app/', source:'https://github.com/Daniel-A-S/Amazon-clone', available:false},
  {title:'Netflix Clone', image:'img/netflix.webp', stack:['React','Axios','Bootstrap','Material UI'],
   description:'A streaming catalog with a featured title, horizontal rows of movie artwork and trailer discovery.',
   demo:'https://sunny-starship-c270a2.netlify.app/', source:'https://github.com/Daniel-A-S/Netflix-Clone-2024', available:false}
];
const badges = items => '<div class="tags">'+items.map(item=>'<span>'+item+'</span>').join('')+'</div>';
const dialog = document.querySelector('dialog');
const viewer = document.querySelector('#viewer');
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclose = () => viewer.replaceChildren();
function show(title, content) {
  dialog.querySelector('strong').textContent = title;
  viewer.replaceChildren(content);
  dialog.showModal();
}
function frame(src, label) {
  const box = document.createElement('div');
  box.className = 'frame';
  const image = new Image();
  image.loading = 'lazy';
  image.alt = label;
  image.src = src;
  const expand = document.createElement('button');
  expand.textContent = 'Expand Preview ⤢';
  expand.onclick = () => show(label, image.cloneNode());
  box.append(image,expand);
  return box;
}
const featured = document.querySelector('#featured');
featured.className = 'card';
featured.innerHTML = `<small>01 / Application development</small><h3>${workbook.title}</h3>
<strong>${workbook.status}</strong><p>${workbook.description}</p>${badges(workbook.stack)}
<div id="gallery"></div>
<details><summary>View Project Details</summary>
<h4>Implemented in the frontend</h4><ul>${workbook.steps.map(([name,text])=>`<li><strong>${name}</strong> — ${text}</li>`).join('')}</ul>
<h4>Planned backend and AI integration</h4><p>${workbook.planned}</p>
<p>Independent prototype. No agency approval, adoption or deployment is implied.</p></details>`;
function gallery(screens) {
  const host = document.querySelector('#gallery');
  const choices = document.createElement('div');
  choices.className = 'choices';
  const panel = document.createElement('div');
  panel.setAttribute('aria-live','polite');
  host.replaceChildren(panel,choices);
  const items = screens.length ? screens : workbook.steps.map(([label,text])=>({label,text}));
  items.forEach(({label,src,text},i)=>{
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => {
      for(const option of choices.children) option.setAttribute('aria-pressed',String(option===button));
      if(src) panel.replaceChildren(frame(src,label));
      else panel.innerHTML = `<div class="workflow"><small>Workbook walkthrough / 0${i+1}</small><h3>${label}</h3><p>${text}</p></div>`;
    };
    choices.append(button);
  });
  choices.firstChild.click();
}
gallery(workbook.screens);
if (location.protocol==='file:' || ['localhost','127.0.0.1'].includes(location.hostname)) {
  const local = document.createElement('label');
  local.innerHTML = 'Private review · Select local screenshots <input type="file" multiple accept="image/png,image/webp,image/jpeg">';
  featured.append(local);
  let urls = [];
  local.querySelector('input').onchange = event => {
    urls.forEach(url=>URL.revokeObjectURL(url));
    urls=[];
    gallery([...event.target.files].map(file=>{
      const src=URL.createObjectURL(file);
      urls.push(src);
      return {src,label:file.name.replace(/\.[^.]+$/,'').replaceAll('-',' ')};
    }));
  };
}
function projectCard(project) {
  const card = document.createElement('div');
  card.className='card';
  const demo = `<a target="_blank" rel="noopener noreferrer" href="${project.demo}">Live Demo ↗</a>`;
  card.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>${badges(project.stack)}
    <div class="controls">${demo}<button>Interactive Preview</button>
    ${project.available ? `<a target="_blank" rel="noopener" href="${project.source}">GitHub Source Code ↗</a>` : '<button disabled>GitHub Source Code · unavailable</button>'}</div>`;
  card.querySelector('button').onclick = () => {
    const pane=document.createElement('div');
    pane.innerHTML=`<div class="controls">${demo}<button>Show screenshot</button></div>`;
    const iframe=document.createElement('iframe');
    iframe.title=project.title;
    iframe.sandbox='allow-scripts allow-same-origin';
    iframe.referrerPolicy='no-referrer';
    iframe.src=project.demo;
    const fallback=()=>iframe.replaceWith(card.querySelector('img').cloneNode());
    pane.querySelector('button').onclick=fallback;
    iframe.onerror=fallback;
    pane.append(iframe);
    show(project.title,pane);
  };
  card.prepend(frame(project.image,project.title));
  return card;
}
document.querySelector('#previous').append(...projects.map(projectCard));
