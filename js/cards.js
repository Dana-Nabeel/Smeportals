// Builds the repeated cards from data.js.
// Each <div data-cards="name"> in the HTML is filled by the template with the same name.

const img = (file, cls = "", alt = "") => `<img src="images/${file}" class="${cls}" alt="${alt}">`;

const statCard = (stat) => `
  <div class="col-6">
    <div class="num-card d-flex justify-content-start align-items-center p-4 mb-3" style="background-color: ${stat.color};">
      ${img(stat.image)}
      <div>
        <h2 class="fw-normal">+ <span class="fw-medium count-number" data-to="${stat.value}">${stat.value}</span></h2>
        <h5 class="fw-normal text-uppercase">${stat.label}</h5>
      </div>
    </div>
  </div>`;

const logoSlide = (file) => `<div class="item-logo text-center">${img(file, "", "Client logo")}</div>`;

const reviewCard = (review) => `
  <div class="item">
    <div class="card">
      <div class="card-top d-flex align-items-center justify-content-start">
        ${img(review.image, "", review.name)}
        <div class="card-header-tabs">
          <h2 class="fw-normal text-start text-capitalize">${review.name}</h2>
          <h3 class="fw-light mb-0 text-start">${review.role}</h3>
        </div>
      </div>
      <div class="card-body p-0 mt-4">
        <p class="fw-light text-start overflow-hidden">${review.text}</p>
      </div>
    </div>
  </div>`;

const solutionCard = (solution) => `
  <div class="col-lg-4 col-md-6 col-12 ser">
    <div class="services d-flex flex-column justify-content-center mb-4 align-items-center">
      <img class="mb-4 p-0" src="images/${solution.image}" width="34" height="34" style="background-color: ${solution.color};" alt="">
      <h4 class="text-center text-capitalize fw-semibold">${solution.title}</h4>
      <p class="text-center fw-light">${solution.text}</p>
      <a href="${solution.link}" class="fw-semibold text-decoration-none text-center" style="color: ${solution.color};">See More</a>
    </div>
  </div>`;

const clientCard = (file) => `
  <div class="col-md-3 col-6 my-3">
    <div class="item-logo text-center p-2">${img(file, "w-100 object-fit-scale h-100", "Client logo")}</div>
  </div>`;

const companyLogo = (file) => `<div class="col-md-3 col-6 my-3">${img(file, "co-logo", "Client logo")}</div>`;

// projects page
const projectCard = (project) => `
  <div class="row project-block mt-5">
    <div class="col-12 mb-4">
      <div class="row project">
        <div class="col-md-6 col-12">
          <div class="pro-img">${img(project.image, "w-100 object-fit-cover mb-4", project.title)}</div>
        </div>
        <div class="col-md-6 col-12 d-flex flex-column justify-content-center project-text">
          <a href="${project.link}" class="text-decoration-none">
            <h3 class="mb-4 text-capitalize fw-semibold">${project.title}</h3>
          </a>
          <p class="mb-4 fw-light">${project.text}</p>
          <a href="${project.link}" class="text-decoration-none fw-medium text-capitalize show-case">
            view case study
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  </div>`;

// "Last projects" under each case study
const smallProjectCard = (project) => `
  <div class="col-lg-4 my-3">
    ${img(project.image, "w-100 object-fit-cover project-thumb", project.title)}
    <p class="fw-light text-capitalize mt-4 mx-3 px-3">${project.title}</p>
    <a href="${project.link}" class="d-flex mx-3 px-3">
      <p class="text-center text-capitalize fw-light">view case study</p>
      <i class="fa-solid fa-arrow-right text-center mx-2 position-relative"></i>
    </a>
  </div>`;

// service pages: the text appears over the photo on hover
const overlayProjectCard = (project) => `
  <div class="srv-box col-lg-4 col-md-6 position-relative mt-5">
    <a href="${project.link}">
      <div class="w-100">
        ${img(project.image, "w-100 object-fit-cover", project.title)}
        <div class="latest-content">
          <h6 class="fw-semibold text-capitalize pb-4">${project.title}</h6>
          <p class="fw-light pb-4">${project.text}</p>
        </div>
      </div>
    </a>
  </div>`;

// centered service card; the two pages only differ in column size and title weight
const serviceCard = (column, weight) => (service) => `
  <div class="${column}">
    <div class="market-services d-flex justify-content-center align-items-center flex-column">
      <div class="svgs">${icons[service.icon]}</div>
      <h4 class="${weight} text-center mt-3 text-capitalize">${service.title}</h4>
      <p class="fw-light text-center mb-4 w-100">${service.text}</p>
      <a href="${service.link}" class="justify-content-center align-items-center p-0 fw-medium">learn more <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  </div>`;

const serviceListCard = (service) => `
  <div class="col-lg-3 col-12 soft-cards px-2">
    <div class="market-services">
      <div class="svgs">${icons[service.icon]}</div>
      <h4 class="fw-medium text-start mt-3 text-capitalize">${service.title}</h4>
      <p class="fw-light text-start mb-4">${service.text}</p>
      <a href="${service.link}" class="d-flex text-decoration-none text-start p-0">
        <p class="fw-light text-capitalize">learn more</p>
        <i class="fa-solid fa-arrow-right"></i>
      </a>
    </div>
  </div>`;

const reasonCard = (reason) => `
  <div class="col-lg-3 col-md-6 my-4">
    <div class="shadowBox d-flex align-items-center justify-content-center" style="height: 125px; background-color: ${reason.color};">
      ${img(reason.image, "object-fit-cover")}
      <div class="text mx-3">
        <p class="mb-0 text-capitalize">${reason.text}</p>
      </div>
    </div>
  </div>`;

const valueCard = (value) => `
  <div class="col-lg-3 col-md-6 my-4">
    <div class="shadowBox">
      ${img(value.image, "object-fit-scale mb-3")}
      <div class="text">
        <h6 class="fw-normal mt-3 mb-3">${value.title}</h6>
        <p class="mb-0 fw-light text-capitalize text-start">${value.text}</p>
      </div>
    </div>
  </div>`;

// a case study should not suggest itself
const currentPage = decodeURIComponent(location.pathname.split("/").pop());
const otherProjects = projects.filter((project) => project.link !== currentPage).slice(0, 3);

const sections = {
  stats: [stats, statCard],
  logos: [logos, logoSlide],
  reviews: [reviews, reviewCard],
  solutions: [solutions, solutionCard],
  clients: [clients, clientCard],
  companies: [companies, companyLogo],
  projects: [projects, projectCard],
  otherProjects: [otherProjects, smallProjectCard],
  latestProjects: [projects.slice(0, 6), overlayProjectCard],
  marketingServices: [marketingServices, serviceCard("col-lg-4 col-md-6 mb-4 serv", "fw-light")],
  softwareServices: [softwareServices, serviceCard("col-12 col-md-6 soft-cards px-2", "fw-semibold")],
  softwareServicesList: [softwareServices, serviceListCard],
  reasons: [reasons, reasonCard],
  values: [values, valueCard],
};

document.querySelectorAll("[data-cards]").forEach((container) => {
  const [items, template] = sections[container.dataset.cards];
  container.innerHTML = items.map(template).join("");
});
