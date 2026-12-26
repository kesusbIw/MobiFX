
const mediaInput = document.getElementById("media-input");
const projectsList = document.getElementById("projects-list");

const projects = [];

mediaInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files || []);

  if (!files.length) return;

  const project = {
    id: Date.now(),
    name: files[0].name.replace(/\.[^/.]+$/, ""),
    files,
    date: new Date().toLocaleDateString("es"),
  };

  projects.unshift(project);
  renderProjects();

  mediaInput.value = "";
});

function renderProjects() {
  projectsList.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const thumbnail = document.createElement("div");
    thumbnail.className = "project-thumb";
    thumbnail.textContent = "🎬";

    const info = document.createElement("div");
    info.className = "project-info";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const details = document.createElement("p");
    details.textContent =
      `${project.files.length} archivos · ${project.date}`;

    info.append(title, details);
    card.append(thumbnail, info);

    projectsList.appendChild(card);
  });
}
