// Builds the sections that repeat between pages.
// Each <div data-section="name"> in the HTML is replaced by the template with the same name.
// Runs before cards.js, because some sections contain cards.

const img = (file, cls = "", alt = "") => `<img src="images/${file}" class="${cls}" alt="${alt}">`;

// file name of the open page; some hosts hide the ".html"
const currentPage = decodeURIComponent(location.pathname.split("/").pop()).replace(/(\.html)?$/, ".html");
const currentProject = projects.find((project) => project.link === currentPage);

const requestButton = () => `
  <a href="Contact Us.html" class="d-flex py-2 px-3 justify-content-center request">
    <p class="fw-normal text-capitalize text-center">request your project</p>
    <i class="fa-solid fa-arrow-right"></i>
  </a>`;

// ---------- Company sections ----------
const numbersSection = () => `
  <div class="position-relative overflow-hidden">
    <div class="container">
      <div class="numbers row d-flex align-items-center justify-content-center" style="padding-top: 113px !important; padding-bottom: 162px !important;">
        <div class="col-md-6">
          <h3 class="mb-2 text-center text-lg-start fw-semibold">Portals in Numbers</h3>
          <p class="text-center text-lg-start fw-light">Join +100 success story</p>
        </div>
        <div class="col-md-6">
          <div class="row" data-cards="stats"></div>
        </div>
      </div>
    </div>
    ${img("back.png", "backimg position-absolute top-0 left-0")}
  </div>`;

const clientsSection = () => `
  <div class="clients">
    <div class="container">
      <h3 class="fw-semibold text-lg-start text-center">Our clients</h3>
      <div class="owl-carousel owl-logo owl-theme mt-5" data-cards="logos"></div>
    </div>
  </div>`;

const reviewsSection = () => `
  <div class="reviews py-5 my-5 overflow-hidden">
    <div class="container">
      <h3 class="fw-semibold text-start">Testimonials</h3>
      <p class="fw-light text-start w-100">Our clients are the key secret of our success</p>
      <div class="owl-reviews owl-carousel owl-theme" data-cards="reviews"></div>
    </div>
  </div>`;

const workWay = (name, text) => `
  <div class="part2 ${name} d-flex my-3 align-items-center pt-1">
    ${img("checked.png")}
    <div class="mx-2">
      <h6 class="fw-light mb-0">${text}</h6>
    </div>
  </div>`;

const howWeWorkSection = () => `
  <div class="theBest">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 textPart">
          <div class="part1">
            <h6 class="fw-semibold text-start">How we work?</h6>
            <p class="fw-light">There are two main ways in which we provide our services</p>
          </div>
          ${workWay("people", "people outsourcing.")}
          ${workWay("projects", "project outsourcing.")}
          <div class="button-display my-5">
            <div class="row">
              <div class="col-md-6">${requestButton()}</div>
              <div class="col-md-4">
                <a href="home.html" class="d-flex py-2 px-3 justify-content-center ourServices">
                  <p class="fw-normal text-capitalize align-items-center">our services</p>
                </a>
              </div>
            </div>
          </div>
          <div class="row companies mt-4" data-cards="companies"></div>
        </div>
        <div class="col-lg-6 expImg">${img("Rectangle 228.png", "mt-3 w-100")}</div>
      </div>
    </div>
  </div>`;

const frameworksSection = () => `
  <p>the best software frameworks that we use in web development service :</p>
  <ul>${frameworks.map((name) => `<li class="text-capitalize fw-light">${name}</li>`).join("")}</ul>`;

// ---------- Project sections ----------
const latestProjectsSection = () => `
  <div class="container">
    <div class="my-4 pt-4">
      <h6 class="fw-medium text-capitalize">the latest projects we worked on</h6>
    </div>
    <div class="row" data-cards="latestProjects"></div>
  </div>`;

const lastProjectsSection = () => `
  <section class="last-proj pb-5 mb-5">
    <div class="container">
      <div class="selected-title pt-4 my-5">
        <h6 class="text-start fw-medium">Last projects</h6>
      </div>
      <div class="row" data-cards="otherProjects"></div>
    </div>
  </section>`;

const includesList = (items) => `
  <p class="mb-4 text-capitalize"><strong>including:</strong></p>
  <ul>${items.map((item) => `<li class="text-capitalize fw-light">${item}</li>`).join("")}</ul>`;

const galleryImage = (file) => `<div class="col-12 col-md-6 px-3 my-3">${img(file, "w-100", currentProject.title)}</div>`;

// the page of one project; category, about and includes are optional
const projectDetailsSection = () => `
  <section class="project-sec">
    <div class="container mt-5 py-5">
      <div class="path d-flex">
        <p class="fw-light text-capitalize">${currentProject.category ?? ""}</p>
      </div>
      <h6 class="fw-medium text-capitalize text-start my-5">${currentProject.title}</h6>
      <h4 class="fw-normal text-start mb-5">${currentProject.summary}</h4>
      ${currentProject.about ? `<p class="mb-4">${currentProject.about}</p>` : ""}
      ${currentProject.includes ? includesList(currentProject.includes) : ""}
      <div class="text-center">
        <div class="row">${currentProject.gallery.map(galleryImage).join("")}</div>
      </div>
      <div class="text-center my-5 pt-4">
        <h6 class="text-capitalize text-center fw-medium">project link to behance</h6>
        <div class="row justify-content-center">
          <div class="col-lg-3 col-md-6 col-8">
            <a href="${currentProject.behance}" target="_blank" class="veiw d-flex justify-content-center align-items-center w-100 py-2 mt-3">
              <p class="text-center fw-semibold text-capitalize">view for behance</p>
              <i class="fa-solid fa-arrow-right text-center mx-2 position-relative top-0"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

// ---------- Contact ----------
const inputClass = "w-100 mb-2 position-relative p-2 fw-light text-start";

const formField = (id, label, control, column = "col-md-6") => `
  <div class="${column} d-flex flex-column mb-3">
    <label class="form-label fw-light w-100 mb-3 text-start text-capitalize" for="${id}">${label}</label>
    ${control}
  </div>`;

const inputField = (id, label, placeholder, type = "text") =>
  formField(id, label, `<input class="${inputClass}" type="${type}" name="${id}" id="${id}" placeholder="${placeholder}">`);

const serviceList = () => `
  <div class="dropdown">
    <input type="text" id="service" name="service" class="${inputClass}" data-bs-toggle="dropdown" placeholder="Select Service" aria-expanded="false" readonly>
    <ul class="dropdown-menu">
      ${formServices.map((service) => `<li class="dropdown-item fw-light">${service}</li>`).join("")}
    </ul>
  </div>`;

const contactForm = () => `
  <form id="contactForm" novalidate>
    <div class="row">
      ${inputField("fname", "First Name *", "First Name")}
      ${inputField("lname", "Last Name *", "Last Name")}
      ${inputField("cname", "Company *", "Company Name")}
      ${formField("service", "Services *", serviceList())}
      ${inputField("number", "Phone Number", "+9665394116885", "tel")}
      ${formField("message", "Message *", `<textarea cols="30" rows="10" class="areaMessage ${inputClass}" name="message" id="message" placeholder="Tell us about your project..."></textarea>`, "col-12")}
      <div class="col-12 d-flex flex-column mb-3">
        <button type="submit" class="btn-arrow btn-submit fw-medium d-flex justify-content-center align-items-center py-3">Submit</button>
      </div>
    </div>
    <div class="d-none" id="alert-sec"><small></small></div>
  </form>`;

const contactItem = (image, label, link, text) => `
  <div class="contact-info text-center">
    ${img(image, "ms-1")}
    <p class="text-uppercase fw-normal m-0 text-center">${label}</p>
    <a class="text-decoration-none" href="${link}"><h5 class="text-center fw-normal">${text}</h5></a>
  </div>`;

const contactSection = () => `
  <div class="applying">
    <div class="container">
      <div class="row">
        <div class="col-lg-6 col-12 pt-5">
          <h2 class="text-capitalize fw-semibold text-start">get in touch!</h2>
          <p class="text-capitalize fw-light text-start m-0 w-100" style="color: #102f77e1;">looking for innovation and excellence for your business?</p>
          <div class="d-flex align-items-center justify-content-evenly justify-content-lg-start mt-5">
            ${contactItem("mail.png", "Email address", `mailto:${contact.email}`, contact.email)}
            ${contactItem("phone.png", "Phone Number", `tel:${contact.phone}`, contact.phone)}
          </div>
        </div>
        <div class="col-lg-6 col-12 mt-5 mt-lg-0">
          <div class="apply-form">${contactForm()}</div>
        </div>
      </div>
    </div>
  </div>`;

// left side of the contact page
const contactRow = (image, link, text, cls = "") => `
  <div class="contact d-flex mb-4">
    <div class="con-img d-flex justify-content-center align-items-center">${img(image, "w-100")}</div>
    <div class="contact-data d-flex flex-column justify-content-center ms-4">
      <a href="${link}" target="_blank" class="text-decoration-none"><h3 class="fw-light ${cls}">${text}</h3></a>
    </div>
  </div>`;

const socialLink = (social) => `
  <a href="${social.link}" class="links me-3 d-flex justify-content-center align-items-center">${img(social.image, "", social.name)}</a>`;

const contactInfo = () => `
  <div class="social-contact mt-5">
    ${contactRow("email.png", `mailto:${contact.email}`, contact.email)}
    ${contactRow("phone-call.png", `tel:${contact.phone}`, contact.phone)}
    ${contactRow("location.png", contact.map, contact.address, "text-capitalize")}
    <div class="contact social-links d-flex">
      <div class="row">
        <div class="col-12 d-flex">
          <div class="con-img">${img("social-media.png", "w-100")}</div>
          <h3 class="text-capitalize fw-light ms-4">connect with us: </h3>
        </div>
        <div class="col-12">
          <div class="links-group d-flex flex-nowrap mt-3">${socialLinks.map(socialLink).join("")}</div>
        </div>
      </div>
    </div>
  </div>`;

const pageSections = {
  numbers: numbersSection,
  clients: clientsSection,
  reviews: reviewsSection,
  howWeWork: howWeWorkSection,
  requestButton,
  frameworks: frameworksSection,
  latestProjects: latestProjectsSection,
  lastProjects: lastProjectsSection,
  projectDetails: projectDetailsSection,
  contact: contactSection,
  contactForm,
  contactInfo,
};

document.querySelectorAll("[data-section]").forEach((placeholder) => {
  placeholder.outerHTML = pageSections[placeholder.dataset.section]();
});
