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
    counter.textContent = `Interactions: ${ineractionCount}`;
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