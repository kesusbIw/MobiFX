
const mediaInput = document.getElementById("media-input");
const projectsList = document.getElementById("projects-list");

const homeScreen = document.getElementById("home-screen");
const editorScreen = document.getElementById("editor-screen");

const videoPreview = document.getElementById("video-preview");
const previewContainer = document.getElementById("preview-container");
const previewPlaceholder = document.getElementById("preview-placeholder");

const videoTrack = document.getElementById("video-track");
const audioTrack = document.getElementById("audio-track");
const textTrack = document.getElementById("text-track");

const projects = [];
let currentProject = null;
let previewImage = null;
let zoomLevel = 1;

function createProject(files) {
  const project = {
    id: Date.now(),
    name: files[0].name.replace(/\.[^/.]+$/, ""),
    files: files,
    date: new Date().toLocaleDateString("es")
  };

  projects.unshift(project);
  renderProjects();
  openEditor(project);
}

mediaInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files || []);

  if (!files.length) return;

  createProject(files);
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

    card.addEventListener("click", () => {
      openEditor(project);
    });

    projectsList.appendChild(card);
  });
}

function openEditor(project) {
  currentProject = project;

  homeScreen.style.display = "none";
  editorScreen.classList.add("active");

  videoTrack.innerHTML = "";
  audioTrack.innerHTML = "";
  textTrack.innerHTML = "";

  videoPreview.pause();
  videoPreview.removeAttribute("src");
  videoPreview.load();

  if (previewImage) {
    previewImage.remove();
    previewImage = null;
  }

  previewPlaceholder.style.display = "block";
  videoPreview.style.display = "none";

  const firstVideo = project.files.find(file =>
    file.type.startsWith("video/")
  );

  const firstImage = project.files.find(file =>
    file.type.startsWith("image/")
  );

  if (firstVideo) {
    videoPreview.src = URL.createObjectURL(firstVideo);
    videoPreview.style.display = "block";
    previewPlaceholder.style.display = "none";
  } else if (firstImage) {
    previewImage = document.createElement("img");
    previewImage.src = URL.createObjectURL(firstImage);
    previewImage.style.maxWidth = "100%";
    previewImage.style.maxHeight = "100%";
    previewImage.style.objectFit = "contain";

    previewContainer.appendChild(previewImage);
    previewPlaceholder.style.display = "none";
  }

  project.files.forEach(file => {
    const clip = document.createElement("div");

    clip.className = "track-clip";
    clip.textContent = file.name;

    if (file.type.startsWith("video/")) {
      videoTrack.appendChild(clip);
    } else if (file.type.startsWith("audio/")) {
      clip.classList.add("audio");
      audioTrack.appendChild(clip);
    } else if (file.type.startsWith("image/")) {
      videoTrack.appendChild(clip);
    }
  });
}

document.getElementById("back-home").addEventListener("click", () => {
  videoPreview.pause();
  editorScreen.classList.remove("active");
  homeScreen.style.display = "block";
  currentProject = null;
});

document.getElementById("play-video").addEventListener("click", () => {
  videoPreview.play().catch(() => {});
});

document.getElementById("pause-video").addEventListener("click", () => {
  videoPreview.pause();
});

document.getElementById("restart-video").addEventListener("click", () => {
  videoPreview.currentTime = 0;
  videoPreview.pause();
});

document.getElementById("zoom-in").addEventListener("click", () => {
  zoomLevel = Math.min(zoomLevel + 0.2, 3);
  videoTrack.style.transform = `scaleX(${zoomLevel})`;
  videoTrack.style.transformOrigin = "left";
});

document.getElementById("zoom-out").addEventListener("click", () => {
  zoomLevel = Math.max(zoomLevel - 0.2, 0.6);
  videoTrack.style.transform = `scaleX(${zoomLevel})`;
  videoTrack.style.transformOrigin = "left";
});

document.getElementById("export-button").addEventListener("click", () => {
  alert("La exportación de vídeo estará disponible en una próxima etapa.");
});

console.log("MobiFX Editor iniciado correctamente.");
