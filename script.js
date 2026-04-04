const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const mainTitle = document.querySelector('#main-title');
const mainSubtitle = document.querySelector('#main-subtitle');
const changeThemeBtn = document.querySelector('#change-theme');
const changeTextBtn = document.querySelector('#change-text');
const addSkillBtn = document.querySelector('#add-skill');
const skillInput = document.querySelector('#skill-input');
const addSkillBtnMain = document.querySelector('#add-skill-btn');
const clearSkillsBtn = document.querySelector('#clear-skills-btn');
const skillsList = document.querySelector('#skills-list');
const loadProjectsBtn = document.querySelector('#load-projects');
const projectsList = document.querySelector('#projects-list');
const counter = document.querySelector('#counter');
const resetCounterBtn = document.querySelector('#reset-counter');

let ineractionCount = 0;
function incrementCounter() {
    ineractionCount++;
    counter.textContent = `${ineractionCount}`;
}

navBtns.forEach(btn => {
    btn.addEventListener('click',() => {
        navBtns.forEach(b => 
            b.classList.remove('active')
        )
    sections.forEach(section =>
        section.classList.remove('active')
    )
    btn.classList.add('active');

    
    const sectionId = btn.dataset.section;
    document.querySelector(`#${sectionId}`).classList.add('active');
    })
    incrementCounter();

})

const themes = ['theme-purple', 'theme-green', 'theme-gold'];
let currentThemeIndex = -1;

changeThemeBtn.addEventListener('click',()=>{
    if(currentThemeIndex >= 0) {
        document.body.classList.remove(themes[currentThemeIndex]);
    }
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    document.body.classList.add(themes[currentThemeIndex]);
    incrementCounter();
})

const titles = [
  "Hi I'm <span>Kifayat</span> 👋",
  "I Build Things for the <span>Web</span> 🌐",
  "Frontend <span>Developer</span> ⚡",
  "30 Day <span>Challenge</span> 🚀"
];

const subtitles = [
  "Aspiring Frontend Developer from Srinagar",
  "Currently on a 30 day GitHub challenge",
  "Building something new every single day",
  "HTML → CSS → JS → React → Job! 💪"
];

let currentText = 0;

changeTextBtn.addEventListener('click',()=>{
    currentText = (currentText + 1) % titles.length;
    mainTitle.innerHTML = titles[currentText];
    mainSubtitle.textContent = subtitles[currentText];
    incrementCounter();
})

addSkillBtn.addEventListener('click', ()=>{
    document.querySelector('#skills').classList.add('active');
    document.querySelector('#about').classList.remove('active');
     navBtns.forEach(function(b) { b.classList.remove('active'); });
     document.querySelector('[data-section="skills"]').classList.add('active');
     skillInput.focus();
     incrementCounter();
})

function addNewSkill(){
    const skillValue = skillInput.value.trim();
    if(!skillValue){
        alert('Please enter a skill');
        return;
    }
    const skillTag = document.createElement('div');
    skillTag.classList.add('skill-tag');
    skillTag.textContent = skillValue;

    skillTag.addEventListener('click',()=>{
        skillTag.remove();
        incrementCounter();
    })
    skillsList.appendChild(skillTag);
    skillInput.value = '';
    skillInput.focus();
    incrementCounter();
}
addSkillBtnMain.addEventListener('click', addNewSkill);

skillInput.addEventListener('keypress',(e)=>{
    if(e.key === 'Enter'){
        addNewSkill();
    }
    })

clearSkillsBtn.addEventListener('click',()=>{
    skillsList.innerHTML = ''; 
    
})

const projects = [
  { title: "Personal Bio Page", desc: "Semantic HTML structure" },
  { title: "CSS Styled Bio", desc: "Dark theme with gold accents" },
  { title: "Flexbox Layout", desc: "Navbar and card layout" },
  { title: "CSS Grid Gallery", desc: "Photo gallery and magazine" },
  { title: "Responsive Design", desc: "Mobile friendly with hamburger" },
  { title: "CSS Animations", desc: "Loader, shapes, staggered fadeIn" },
  { title: "Portfolio Site", desc: "Live at saqibyasin.github.io" },
];

loadProjectsBtn.addEventListener('click',()=>{
    projectsList.innerHTML = '';
    projects.forEach((project,index)=>{
        const card = document.createElement('div');
        card.classList.add('project-card');
        card.innerHTML =`
            <h3>${project.title}</h3>
            <p>${project.desc}</p>
        `;
        projectsList.appendChild(card);
    });
     loadProjectsBtn.textContent = "Reload Projects 🔄";
  incrementCounter();
})

resetCounterBtn.addEventListener('click',()=>{
    ineractionCount = 0;
    counter.textContent = `${ineractionCount}`;
}
)