const ACADEMY_URL = "https://creator-it-academy.com/"
const TOPIC_KEY = "portfolio-site"

const DATA = {
    SKILLS: [
        {
            name: 'HTML',
            experience: '2024-12-27',
        },

        {
            name: 'CSS',
            experience: '2025-01-03',
        },

        {
            name: 'SCSS',
            experience: '2025-04-18',
        },

        {
            name: 'JavaScript',
            experience: '2025-06-04',
        },

        {
            name: 'GIT',
            experience: '2025-10-29',
        },

        {
            name: 'NodeJs',
            experience: '2026-03-01',
        },
    ]
}

const ui = {
    nav_list: document.querySelectorAll('.nav-list li'),

    skills_page: document.querySelector('.skills-page'),
    skill_card: document.querySelector('.skill'),

    skill_popup: document.querySelector('.skill-popup'),

    academy: document.querySelector(".academy-box-logo"),
}

ui.nav_list.forEach((nav) => {
    nav.addEventListener('click', () => {
        const targetSection = document.querySelector(`.${nav.id}`)

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',

            })
        }
    })
})

const projectTemplate = document.querySelector(".project");

const projectsPage = document.querySelector(".projects-part");

async function fetchUser(params) {
    const username = 'stchll'
    const url = `https://api.github.com/users/${username}/repos`

    try {
        const response = await fetch(url, {
            headers: {
                'Authorization': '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'
            }
        });

        if (!response.ok) {
            console.error(`Can't fetching user: ${username}`);

            return
        }

        const projects = await response.json();
        projectsPage.innerHTML = ``

        for (let project of projects) {
            if (project.topics && project.topics.includes(TOPIC_KEY)) {
                console.log(project);


                const thumbnail = `https://raw.githubusercontent.com/${username}/${project.name}/main/img/thumbnail.png`;

                const clone = projectTemplate.cloneNode(true);
                clone.style.display = "flex";

                const techContainer = clone.querySelector(".technologies-container");
                if (techContainer) techContainer.innerHTML = '';

                const language = project.language
                const desc = project.description

                const controlls = [
                    {
                        href: project.homepage,
                        btn: clone.querySelector(".project-link-btn"),
                    },

                    {
                        href: project.html_url,
                        btn: clone.querySelector(".github-project-btn"),
                    },

                ]

                if (language) {
                    const langElement = document.createElement("img");
                    langElement.className = "lang-icon"
                    langElement.src = `./img/${language}.png`;
                    techContainer.appendChild(langElement);
                }



                clone.querySelector(".project-name").textContent = project.name
                clone.querySelector(".project-desc").textContent = desc || "No description!"
                clone.querySelector(".project-thumbnail").src = thumbnail

                for (let el of controlls) {
                    if (el.href && el.btn) {
                        el.btn.style.display = 'block';

                        el.btn.onclick = function () {
                            window.open(el.href, '_blank')
                        }
                    } else {
                        el.btn.style.display = 'none';
                    }
                }

                projectsPage.appendChild(clone);
            }
        }


    } catch (error) {
        console.error("Error fetching user info:", error);
    }
}

fetchUser()

function calculateExpirience(startDate, endDate = new Date()) {
    let start = new Date(startDate);
    let end = new Date(endDate);

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
        months--;
        let lastMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return {
        years: years,
        months: months,
        days: days,
        toString() {
            let result = [];
            if (years > 0) result.push(years + ' y.');
            if (months > 0) result.push(months + ' m.');
            if (days > 0) result.push(days + ' d.');

            console.log(result);


            return result.join(' ') || ' Fail.';
        }
    };
}


function SyncSkills() {
    for (let skill of DATA.SKILLS) {
        const newSkill = ui.skill_card.cloneNode(true)
        newSkill.style.display = 'flex'
        ui.skills_page.append(newSkill)


        newSkill.querySelector('.skill-icon').src = './img/' + skill.name + '.png'
        newSkill.querySelector('.skill-name').textContent = skill.name

        newSkill.addEventListener('click', () => {
            ui.skill_popup.querySelector('.popup-skill-img').src = './img/' + skill.name + '.png'
            ui.skill_popup.querySelector('.popup-skill-name').textContent = skill.name

            ui.skill_popup.style.display = 'block'

            const experienceTime = calculateExpirience(skill.experience).toString()

            if (experienceTime) {
                ui.skill_popup.querySelector('.popup-skill-exp').textContent = 'Experience: ' + experienceTime
                ui.skill_popup.querySelector('.popup-skill-tyr-date').textContent = 'First tried: ' + skill.experience
            }
        })
    }
}

SyncSkills()

ui.skill_popup.querySelector('.popup-skill-close').addEventListener('click', () => {
    ui.skill_popup.style.display = 'none'
})

const typingText = Typify('#typify-text', {
    text: [`Hi , I'm Chepil Stepan`, `I'm a front-end developer!`, `Welcome to my Protfolio!`],
    delay: 100,
    loop: false,
    cursor: true,
    stringDelay: 1000,
});

ui.academy.addEventListener("click", () => {
    window.open(ACADEMY_URL, "_blank")
})