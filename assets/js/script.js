const projects = [
  //liste de projets
  {
    //projet
    name: "cover experimentation", //attribut
    date: 2025,
    type: "graphic design",
    legende: "Essai d'une création de cover",
    image: "assets/img/carti_cover.jpg",
  },
  {
    //projet
    name: "cover experimentation", //attribut
    date: 2025,
    type: "graphic design",
    legende: "Essai d'une création de cover",
    image: "assets/img/carti_cover.jpg",
  },
];

function carteProject(listeDeProjets) {
  const projetCard = document.getElementById("projetCard");

  for (let i = 0; i < listeDeProjets.length; i++) {
    const currentProject = document.createElement("div"); // a chaquez boucle, il fait une div qui va contenir tt les données, et à la fin, il les fous dans ma div projetCard
    currentProject.className = "carte-projet"; // je nomme ma carte avec l'id

    const projet = listeDeProjets[i];
    console.log(projet);

    const name = document.createElement("h3");
    name.textContent = projet.name;

    const date = document.createElement("p");
    date.textContent = projet.date;

    const type = document.createElement("p");
    type.textContent = projet.type;

    const legende = document.createElement("p");
    legende.textContent = projet.legende;

    const image = document.createElement("img");
    image.src = projet.image;

    currentProject.append(image, name, date, type, legende);
    projetCard.appendChild(currentProject);
  }
}
carteProject(projects);
