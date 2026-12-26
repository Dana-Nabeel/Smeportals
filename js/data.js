// Content of every repeated card on the site. Edit here and all pages update.
// Images are file names inside the images folder.

// "Portals in Numbers" counters
const stats = [
  { image: "customer-engagement.png", value: 128, label: "Clients", color: "#fff9ee" },
  { image: "awareness.png", value: 10, label: "Experiences", color: "#DEE1E7" },
  { image: "talent-management.png", value: 50, label: "Talent", color: "rgba(222, 225, 231, 0.4)" },
  { image: "closure.png", value: 750, label: "Project", color: "rgb(221 241 242 / 40%)" },
];

// Client logos in the moving strip
const logos = [
  "client1.png", "1.jpeg", "2.png", "3.png", "5.png", "4.png", "6.png", "10.png",
  "11.png", "27.png", "13.png", "14.png", "15-768x329.png", "16.png", "17.png", "18.png",
  "19.png", "20.png", "21.png", "22.png", "23.png",
];

// Testimonials
const reviews = [
  { name: "Mr. Ahmed Ali Al-Amoudi", role: "Head of ETTIGAHAT AlTAMAYOUZ for Media Consultations & Public Relations", image: "Ahmed-Almodi.jpg", text: "“PORTALS is a true value-addition to The Business Development sector. They are very intelligent when it comes to customers’ needs identification and satisfaction. PORTALS offer the best Content Creation, Management and Marketing solutions. And successfully combine Digital and Management services. I wish them all success and progress.”" },
  { name: "Dr. Adnan El-Bar", role: "Head of The Consultant Office for Business Informatics", image: "Dr.-Adnan-El-Bar.jpg", text: "“PORTALS are a new concept in Business Development world. They stood with us since our start and until our name became known and popular in MEDIA and for influencers. They are a complete-integrated business development establishment. I believe they are unique for their Technical and Management solutions. Way to go, PORTALS!”" },
  { name: "Dr. Ihab Abu-Rukbah", role: "Head of AME Group for Consultations and Events Management", image: "Dr.-Ihap.png", text: "“We are proud and glad for the chance of working with PORTALS. We worked with them and found them very professional and disciplined. I think PORTALS are Pioneers in what they provide and their services/solutions can be considered very valuable for Businesses. All the luck, PORTALS!”" },
  { name: "Prof Maher Atari, DMD, PhD", role: "CEO and Chief Scientific Officer at bio-intelligences", image: "Prof-Maher-Atari.png", text: "“It is a great step to work with PORTALS, they are very professional, fast, high level of service and can compete with large companies in the sector. Very proud and happy with the result of our project done by PORTALS. Best of luck and go ahead with everything.”" },
];

// Home page: main solutions
const solutions = [
  { title: "Marketing Solutions", text: "We take care of your digital presence from brand awareness to achieve real sales and more Quality, efficiency, and expertise all in one place!", image: "bullhorn.png", color: "#0a2669", link: "Markrting Solutions.html" },
  { title: "Software Solutions", text: "Stand out among competitors with innovative software solutions that meet your business requirements!", image: "software-development.png", color: "#00c4d1", link: "Software Solutions.html" },
  { title: "Training Portal", text: "We offer training courses in various digital fields held by our team of experts. Start your learning Now!", image: "online-training.png", color: "#787878", link: "home.html" },
];

// Logos on the clients page
const clients = [
  "1.jpeg", "2.png", "3.png", "4.png", "5.png", "6.png", "7.png", "8.png",
  "9.png", "10.jpg", "11.png", "12-768x202.png", "12.png", "13.png", "14.png", "15-768x329.png",
  "16.png", "17.png", "18.png", "19.png", "20.png", "21.png", "22.png", "23.png",
  "24.png", "25.png", "26.png", "27.png", "28.png", "29-768x329.png", "29.png", "30.png",
  "31.png", "32.png", "33.png", "34.png", "35.png", "36-768x329.png", "39.png", "40-768x329.png",
  "41.png", "42.png", "43.png", "45-768x389.png", "46.png", "47.png", "49.png", "50.png",
  "52.png", "53-768x329.png", "54.png", "55.png", "56.jpeg", "58.png", "59.png", "60.png",
  "61.png", "62.png", "63.png", "64.png", "65.png", "67.png", "68.png", "69.png",
  "70.png", "71.png", "72.png", "73.png", "74.png", "75.png", "76.png", "77.png",
  "78.png", "79.png", "client1.png", "headerar.png", "81.jpg", "82.png", "83.png",
];

// All projects. "text" is the short description on the cards; category, summary, includes, gallery and
// behance fill the project's own page. Used on the projects page, the case studies and the service pages
const projects = [
  {
    title: "wall mural design",
    text: "Wall mural design for the interior facilities of Al Ma’arefa University, Diriyah",
    image: "0002.png",
    link: "Wall Mural Design.html",
    summary: "Wall mural design for the interior facilities of Al Ma’arefa University, Diriyah",
    about: "Despite the project’s complexity, it was completed in record time. +300 designs have been created in 5 days. In terms of size, the wall mural designs ranged from 4 meters to 30 meters, with a total area of 2350 square meters",
    gallery: ["WhatsApp-Image-2023-03-30-at-2.00.17-PM.jpeg", "WhatsApp-Image-2023-03-30-at-2.00.17-PM-1.jpeg"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "prince sultan college",
    text: "Producing a motion graphic video, including scenario, writing, drawing, moving and voice over",
    image: "03-2048x1127.jpg",
    link: "Prince Sultan College.html",
    category: "motion graphic/",
    summary: "Producing Motion Graphic Video",
    includes: ["scenario writing", "drawing", "moving", "voice over"],
    gallery: ["03-2048x1127.jpg"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "search x",
    text: "An agreement signed with Search X to provide marketing and software services, including websites",
    image: "04-2048x1127.jpg",
    link: "Search x.html",
    category: "UX\\UI/web design and development/",
    summary: "An agreement signed with Search X to provide Marketing and Software services",
    includes: ["website development", "UX\\UI design", "content writing", "translation"],
    gallery: ["Macbook_Air_Mockup_3.png", "Macbook_Air_Mockup_7.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "rawd aljinan",
    text: "An agreement signed with Rawd Al-Jinan Schools to provide marketing and software services",
    image: "01-2048x1127.jpg",
    link: "Rawd Aljinan.html",
    category: "mobile app development/uX\\UI/",
    summary: "An agreement signed with Rawd Al-Jinan Schools to provide marketing and software services",
    includes: ["website design and development", "social media managing", "social media designs", "content writing", "pay ads campaigns", "mobile app design and development"],
    gallery: ["Free_iPhone_11_Pro_Mockup_2-1.png", "Free_iPhone_11_Pro_Mockup_3-1.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "a2 solution branding",
    text: "An agreement signed with A2 Solutions Company for branding",
    image: "Soultions-Logo-01.jpg",
    link: "A2 Solution.html",
    category: "branding/",
    summary: "An agreement has been signed with A2 Solutions Company for the purpose of completing the branding project",
    includes: ["logo design", "brochure design", "folder design", "business card design", "banner mockup"],
    gallery: ["Soultions-Logo-01.jpg", "A4-Folder-and-Paper-Mockups.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "booth design",
    text: "This Booth is designed for one of our clients who participated in GITEX Dubai",
    image: "both.png",
    link: "Booth Design.html",
    category: "branding/",
    summary: "This Booth is designed for one of our clients who participated in GITEX Dubai 2022 Exhibition",
    gallery: ["both.png", "both2.png", "both3.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "Ihtiwa'a platform",
    text: "An agreement signed with Ihtiwa’a Platform to provide marketing and software services",
    image: "5-2048x1127.jpg",
    link: "Ihtiwa'a Platform.html",
    category: "mobile app development/",
    summary: "An agreement signed with Ihtiwa’a Platform to provide marketing and software services",
    includes: ["mobile app design and development"],
    gallery: ["Free_iPhone_13_Mockup_3-1.png", "Free_iPhone_13_Mockup_4-1.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "Eysar",
    text: "An agreement signed with Eysar to provide marketing and software services, including branding",
    image: "6-2048x1127.jpg",
    link: "Eysar.html",
    category: "branding/web design and development/",
    summary: "An agreement signed with Eysar to provide Marketing and Software services",
    includes: ["website design and development", "branding"],
    gallery: ["Envelope-and-A4-Paper.png", "stickers-1.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
  {
    title: "Boyoot",
    text: "Boyoot is an e-store that sells skin, body, and hair care products",
    image: "7-1-2048x1127.jpg",
    link: "boyoot.html",
    category: "social media design/",
    summary: "Boyoot is an e-store that sells skin, body, and hair care products. We are responsible for all the Digital Marketing Activities for our partner Boyoot",
    includes: ["website development", "social media managing", "social media designs", "content creation", "paid ads", "branding", "sales", "video creation"],
    gallery: ["3 (1).png", "1.png"],
    behance: "https://www.behance.net/gallery/164451749/Wall-mural-design-for-the-interior-facilities-of-Al-Marefa-University-Diriyah",
  },
];

// Marketing services
const marketingServices = [
  { title: "Marketing Consulting Services", text: "The consulting services sector has a significant role in the success and expansion", icon: "consulting", link: "Contact Us.html" },
  { title: "Content Creation", text: "Are you willing to eliminate content writing in your marketing strategy? Great, you are", icon: "content", link: "Contact Us.html" },
  { title: "SEO", text: "Search Engine Optimization, there is no doubt that all businesses seek to increase customers", icon: "seo", link: "Contact Us.html" },
  { title: "Creative Design Services", text: "What makes your business stand out from competitors and stick in people’s minds? People", icon: "design", link: "Contact Us.html" },
  { title: "Social Media Management", text: "The number of social media users around the world has reached 4.70 billion people,", icon: "social", link: "Contact Us.html" },
  { title: "Paid Ads Campaigns", text: "Forbes International magazine predicts that advertising through digital marketing tools directed to mobile will", icon: "ads", link: "Contact Us.html" },
];

// Software services
const softwareServices = [
  { title: "Web Design and Development", text: "Web Design and Development It is evident that no body wants to lose website", icon: "web", link: "web design and development.html" },
  { title: "Mobile App Development", text: "There is no wonder that the mobile app industry is thriving with more than", icon: "mobile", link: "Mobile app development.html" },
  { title: "Customer Relation Management System", text: "Do you face difficulties in managing business relationships between you and your customers? CRM", icon: "crm", link: "Contact Us.html" },
  { title: "Artificial Intelligence", text: "The use of artificial intelligence has recently prospered in various sectors so the total", icon: "ai", link: "Contact Us.html" },
];

// About page: why us
const reasons = [
  { text: "Provide integrated services in one place", image: "settings.png", color: "#ddf1f2" },
  { text: "Guarantee information confidentiality", image: "badge.png", color: "#E9E7F6" },
  { text: "Committed to our promises", image: "honesty.png", color: "#FFF9EE" },
  { text: "Team of senior experts in various fields", image: "support.png", color: "#ddf1f2" },
];

// About page: our values
const values = [
  { title: "Quality", text: "Is what our current customers will communicate to our future customers", image: "exclusive.png" },
  { title: "Collaboration", text: "We believe that teamwork and collaboration create what individuals cannot do alone", image: "collaboration.png" },
  { title: "Excellence and creativity", text: "Excellence and creativity are the main triggers of our business", image: "creativity.png" },
  { title: "Ownership", text: "We stand behind our promises", image: "ownership.png" },
];

// Logos under "How we work?"
const companies = [
  "5.png", "3.png", "2.png", "1.jpeg",
];

// Icons of the service cards
const icons = {
  consulting: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M18 31.5C25.4558 31.5 31.5 25.4558 31.5 18C31.5 10.5442 25.4558 4.5 18 4.5C10.5442 4.5 4.5 10.5442 4.5 18C4.5 25.4558 10.5442 31.5 18 31.5Z" fill="#0A2669"></path><path d="M18 31.5C25.4558 31.5 31.5 25.4558 31.5 18C31.5 10.5442 25.4558 4.5 18 4.5C10.5442 4.5 4.5 10.5442 4.5 18C4.5 25.4558 10.5442 31.5 18 31.5Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.875 16.875H18V24.75H19.125" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18.4375 11.8125C18.4375 12.0541 18.2416 12.25 18 12.25C17.7584 12.25 17.5625 12.0541 17.5625 11.8125C17.5625 11.5709 17.7584 11.375 18 11.375C18.2416 11.375 18.4375 11.5709 18.4375 11.8125Z" fill="#0A2669" stroke="#0A2669" stroke-width="2.5"></path></svg>`,
  content: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M11.0677 23.486C9.73 22.4412 8.64653 21.1068 7.89872 19.583C7.15091 18.0593 6.75822 16.3858 6.75017 14.6885C6.71648 8.59067 11.6325 3.52169 17.7287 3.3782C20.091 3.32132 22.4113 4.0097 24.3604 5.3457C26.3094 6.6817 27.7884 8.59748 28.5874 10.8213C29.3863 13.0451 29.4648 15.4641 28.8117 17.735C28.1586 20.0059 26.807 22.0136 24.9487 23.4731C24.5393 23.7903 24.2075 24.1963 23.9782 24.6605C23.7489 25.1248 23.6281 25.6351 23.625 26.1529L23.625 27C23.625 27.2984 23.5065 27.5845 23.2955 27.7955C23.0845 28.0065 22.7984 28.125 22.5 28.125H13.5C13.2016 28.125 12.9155 28.0065 12.7045 27.7955C12.4935 27.5845 12.375 27.2984 12.375 27L12.375 26.1519C12.3737 25.6375 12.2553 25.1301 12.0288 24.6682C11.8023 24.2063 11.4736 23.802 11.0677 23.486V23.486Z" fill="#0A2669"></path><path d="M12.375 32.625H23.625" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18 28.125V20.25" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.5 15.75L18 20.25L22.5 15.75" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M11.0677 23.486C9.73 22.4412 8.64653 21.1068 7.89872 19.583C7.15091 18.0593 6.75822 16.3858 6.75017 14.6885C6.71648 8.59067 11.6325 3.52169 17.7287 3.3782C20.091 3.32132 22.4113 4.0097 24.3604 5.3457C26.3094 6.6817 27.7884 8.59748 28.5874 10.8213C29.3863 13.0451 29.4648 15.4641 28.8117 17.735C28.1586 20.0059 26.807 22.0136 24.9487 23.4731C24.5393 23.7903 24.2075 24.1963 23.9782 24.6605C23.7489 25.1248 23.6281 25.6351 23.625 26.1529L23.625 27C23.625 27.2984 23.5065 27.5845 23.2955 27.7955C23.0845 28.0065 22.7984 28.125 22.5 28.125H13.5C13.2016 28.125 12.9155 28.0065 12.7045 27.7955C12.4935 27.5845 12.375 27.2984 12.375 27L12.375 26.1519C12.3737 25.6375 12.2553 25.1301 12.0288 24.6682C11.8023 24.2063 11.4736 23.802 11.0677 23.486V23.486Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  seo: `<svg width="36" height="37" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.001 21.3755V34.8755" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18.001 21.3755C19.5543 21.3755 20.8135 20.1163 20.8135 18.563C20.8135 17.0097 19.5543 15.7505 18.001 15.7505C16.4477 15.7505 15.1885 17.0097 15.1885 18.563C15.1885 20.1163 16.4477 21.3755 18.001 21.3755Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10.126 10.1255V4.50049C10.126 4.20212 10.2445 3.91597 10.4555 3.70499C10.6665 3.49401 10.9526 3.37549 11.251 3.37549H24.751C25.0493 3.37549 25.3355 3.49401 25.5465 3.70499C25.7575 3.91597 25.876 4.20212 25.876 4.50049V10.1255" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M10.126 10.1255L6.27471 17.9204C6.18333 18.1054 6.14456 18.3119 6.16266 18.5175C6.18076 18.723 6.25503 18.9196 6.37734 19.0857L18.001 34.8755L29.6245 19.0856C29.7468 18.9195 29.8211 18.7229 29.8392 18.5174C29.8573 18.3119 29.8185 18.1054 29.7271 17.9204L25.876 10.1255H10.126Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  design: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M18 18C24.8345 18 30.375 14.9779 30.375 11.25C30.375 7.52208 24.8345 4.5 18 4.5C11.1655 4.5 5.625 7.52208 5.625 11.25C5.625 14.9779 11.1655 18 18 18Z" fill="#0A2669"></path><path d="M18 18C24.8345 18 30.375 14.9779 30.375 11.25C30.375 7.52208 24.8345 4.5 18 4.5C11.1655 4.5 5.625 7.52208 5.625 11.25C5.625 14.9779 11.1655 18 18 18Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.625 11.25V18C5.625 21.7279 11.1655 24.75 18 24.75C24.8345 24.75 30.375 21.7279 30.375 18V11.25" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.625 18V24.75C5.625 28.4779 11.1655 31.5 18 31.5C24.8345 31.5 30.375 28.4779 30.375 24.75V18" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  social: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M28.125 6.75H7.875C7.72726 6.75 7.58097 6.7791 7.44448 6.83563C7.30799 6.89217 7.18397 6.97504 7.0795 7.0795C6.97504 7.18397 6.89217 7.30799 6.83563 7.44448C6.7791 7.58097 6.75 7.72726 6.75 7.875V28.125C6.75 28.2727 6.7791 28.419 6.83563 28.5555C6.89217 28.692 6.97504 28.816 7.0795 28.9205C7.18397 29.025 7.30799 29.1078 7.44448 29.1644C7.58097 29.2209 7.72726 29.25 7.875 29.25H28.125C28.2727 29.25 28.419 29.2209 28.5555 29.1644C28.692 29.1078 28.816 29.025 28.9205 28.9205C29.025 28.816 29.1078 28.692 29.1644 28.5555C29.2209 28.419 29.25 28.2727 29.25 28.125V7.875C29.25 7.72726 29.2209 7.58097 29.1644 7.44448C29.1078 7.30799 29.025 7.18397 28.9205 7.0795C28.816 6.97504 28.692 6.89217 28.5555 6.83563C28.419 6.7791 28.2727 6.75 28.125 6.75V6.75ZM21.9375 21.9375H14.0625V14.0625H21.9375V21.9375Z" fill="#0A2669"></path><path d="M21.9375 14.0625H14.0625V21.9375H21.9375V14.0625Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M28.125 6.75H7.875C7.25368 6.75 6.75 7.25368 6.75 7.875V28.125C6.75 28.7463 7.25368 29.25 7.875 29.25H28.125C28.7463 29.25 29.25 28.7463 29.25 28.125V7.875C29.25 7.25368 28.7463 6.75 28.125 6.75Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M29.25 14.625H32.625" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M29.25 21.375H32.625" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.375 14.625H6.75" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.375 21.375H6.75" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M21.375 29.25V32.625" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M14.625 29.25V32.625" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M21.375 3.375V6.75" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M14.625 3.375V6.75" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  ads: `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M4.65591 10.493C4.55388 10.6661 4.50009 10.8633 4.50012 11.0642V24.9358C4.50012 25.1354 4.55324 25.3314 4.65401 25.5037C4.75479 25.6761 4.8996 25.8184 5.07358 25.9163L17.4486 32.8772C17.617 32.972 17.8069 33.0218 18.0001 33.0217L18.0016 33.0217L18.1336 18L4.65593 10.493L4.65591 10.493Z" fill="#0A2669"></path><path d="M31.5001 24.9358V11.0642C31.5001 10.8646 31.447 10.6686 31.3462 10.4963C31.2455 10.3239 31.1006 10.1816 30.9267 10.0837L18.5517 3.12275C18.3833 3.02803 18.1933 2.97827 18.0001 2.97827C17.8069 2.97827 17.617 3.02803 17.4486 3.12275L5.07358 10.0837C4.8996 10.1816 4.75479 10.3239 4.65401 10.4963C4.55324 10.6686 4.50012 10.8646 4.50012 11.0642V24.9358C4.50012 25.1354 4.55324 25.3314 4.65401 25.5038C4.75479 25.6761 4.8996 25.8185 5.07358 25.9163L17.4486 32.8773C17.617 32.972 17.8069 33.0217 18.0001 33.0217C18.1933 33.0217 18.3833 32.972 18.5517 32.8773L30.9267 25.9163C31.1006 25.8185 31.2455 25.6761 31.3462 25.5038C31.447 25.3314 31.5001 25.1354 31.5001 24.9358Z" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M24.8938 21.4469V14.1344L11.2501 6.60938" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M31.345 10.4944L18.1335 18L4.65588 10.493" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M18.1335 18L18.0015 33.0217" stroke="#0A2669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  web: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M16.1856 16.4493C22.058 16.4493 26.8185 13.8527 26.8185 10.6496C26.8185 7.44647 22.058 4.84983 16.1856 4.84983C10.3132 4.84983 5.55273 7.44647 5.55273 10.6496C5.55273 13.8527 10.3132 16.4493 16.1856 16.4493Z" fill="white"></path><path d="M16.1856 16.4493C22.058 16.4493 26.8185 13.8527 26.8185 10.6496C26.8185 7.44647 22.058 4.84983 16.1856 4.84983C10.3132 4.84983 5.55273 7.44647 5.55273 10.6496C5.55273 13.8527 10.3132 16.4493 16.1856 16.4493Z" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.55273 10.6496V16.4493C5.55273 19.6524 10.3132 22.2491 16.1856 22.2491C22.058 22.2491 26.8185 19.6524 26.8185 16.4493V10.6496" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M5.55273 16.4493V22.2491C5.55273 25.4522 10.3132 28.0488 16.1856 28.0488C22.058 28.0488 26.8185 25.4522 26.8185 22.2491V16.4493" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  mobile: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M25.4301 16.4493V18.3826C25.4301 20.9462 24.4117 23.4049 22.599 25.2176C20.7862 27.0304 18.3275 28.0488 15.7639 28.0488C13.2003 28.0488 10.7416 27.0304 8.92883 25.2176C7.11606 23.4049 6.09766 20.9462 6.09766 18.3826V16.4493H25.4301Z" fill="#0A2669"></path><path d="M19.6247 12.0995C19.6247 12.3664 19.4083 12.5828 19.1413 12.5828C18.8744 12.5828 18.658 12.3664 18.658 12.0995C18.658 11.8326 18.8744 11.6162 19.1413 11.6162C19.4083 11.6162 19.6247 11.8326 19.6247 12.0995Z" fill="#0A2669" stroke="#0A2669" stroke-width="1.93325"></path><path d="M12.8571 12.0995C12.8571 12.3664 12.6407 12.5828 12.3738 12.5828C12.1068 12.5828 11.8905 12.3664 11.8905 12.0995C11.8905 11.8326 12.1068 11.6162 12.3738 11.6162C12.6407 11.6162 12.8571 11.8326 12.8571 12.0995Z" fill="#0A2669" stroke="#0A2669" stroke-width="1.93325"></path><path d="M15.7656 16.4493V27.0822" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M29.7802 16.4493L1.74805 16.4493" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M25.4301 18.3826C25.4301 20.9462 24.4117 23.4049 22.599 25.2176C20.7862 27.0304 18.3275 28.0488 15.7639 28.0488C13.2003 28.0488 10.7416 27.0304 8.92883 25.2176C7.11606 23.4049 6.09766 20.9462 6.09766 18.3826V14.5161C6.09766 11.9524 7.11606 9.49378 8.92883 7.68101C10.7416 5.86824 13.2003 4.84983 15.7639 4.84983C18.3275 4.84983 20.7862 5.86824 22.599 7.68101C24.4117 9.49378 25.4301 11.9524 25.4301 14.5161V18.3826Z" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M28.3223 23.699L24.8496 21.694" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M28.3223 9.19965L24.8496 11.2046" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.20898 9.19965L6.68173 11.2046" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M3.20898 23.699L6.6817 21.694" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  crm: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M4.87995 9.99916C4.79228 10.1479 4.74606 10.3173 4.74609 10.4899V22.4087C4.74609 22.5802 4.79173 22.7487 4.87832 22.8967C4.96491 23.0448 5.08933 23.1671 5.23882 23.2512L15.8717 29.2322C16.0164 29.3136 16.1796 29.3563 16.3456 29.3563L16.3468 29.3563L16.4603 16.4493L4.87997 9.99917L4.87995 9.99916Z" fill="#0A2669"></path><path d="M27.9451 22.4087V10.4899C27.9451 10.3184 27.8994 10.15 27.8129 10.0019C27.7263 9.85389 27.6018 9.73155 27.4524 9.64746L16.8195 3.66647C16.6748 3.58508 16.5116 3.54233 16.3456 3.54233C16.1796 3.54233 16.0164 3.58508 15.8717 3.66647L5.23882 9.64746C5.08933 9.73155 4.96491 9.85389 4.87832 10.0019C4.79173 10.15 4.74609 10.3184 4.74609 10.4899V22.4087C4.74609 22.5802 4.79173 22.7487 4.87832 22.8967C4.96491 23.0448 5.08933 23.1671 5.23882 23.2512L15.8717 29.2322C16.0164 29.3136 16.1796 29.3563 16.3456 29.3563C16.5116 29.3563 16.6748 29.3136 16.8195 29.2322L27.4524 23.2512C27.6018 23.1671 27.7263 23.0448 27.8129 22.8967C27.8994 22.7487 27.9451 22.5802 27.9451 22.4087Z" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M22.2679 19.4109V13.1279L10.5449 6.66225" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M27.8107 10.0004L16.4592 16.4493L4.87891 9.99916" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16.4611 16.4493L16.3477 29.3563" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
  ai: `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.2" d="M25.6805 16.3809L22.3715 9.68337H8.83876L5.52967 16.381C5.45116 16.5399 5.41786 16.7174 5.43342 16.8939C5.44897 17.0705 5.51279 17.2394 5.61788 17.3822L15.6051 30.9491L25.5923 17.3821C25.6974 17.2394 25.7612 17.0705 25.7768 16.8939C25.7924 16.7173 25.7591 16.5398 25.6805 16.3809V16.3809ZM15.6051 19.3496C15.1272 19.3496 14.66 19.2079 14.2626 18.9424C13.8652 18.6768 13.5554 18.2994 13.3725 17.8578C13.1896 17.4163 13.1418 16.9304 13.235 16.4616C13.3282 15.9928 13.5584 15.5623 13.8964 15.2243C14.2343 14.8863 14.6649 14.6562 15.1337 14.5629C15.6024 14.4697 16.0883 14.5175 16.5299 14.7004C16.9715 14.8833 17.3489 15.1931 17.6144 15.5905C17.88 15.9879 18.0217 16.4551 18.0217 16.9331C18.0217 17.2504 17.9592 17.5646 17.8377 17.8578C17.7163 18.151 17.5383 18.4174 17.3139 18.6418C17.0895 18.8662 16.8231 19.0442 16.5299 19.1657C16.2367 19.2871 15.9225 19.3496 15.6051 19.3496V19.3496Z" fill="#0A2669"></path><path d="M15.6055 19.3496L15.6055 30.9491" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M15.6041 19.3496C16.9387 19.3496 18.0206 18.2677 18.0206 16.9331C18.0206 15.5984 16.9387 14.5165 15.6041 14.5165C14.2694 14.5165 13.1875 15.5984 13.1875 16.9331C13.1875 18.2677 14.2694 19.3496 15.6041 19.3496Z" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M8.83789 9.68337V4.85025C8.83789 4.59388 8.93973 4.34802 9.12101 4.16674C9.30229 3.98547 9.54815 3.88363 9.80452 3.88363H21.404C21.6604 3.88363 21.9062 3.98547 22.0875 4.16674C22.2688 4.34802 22.3706 4.59388 22.3706 4.85025V9.68337" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path><path d="M8.83876 9.68337L5.52969 16.381C5.45117 16.5399 5.41786 16.7174 5.43341 16.8939C5.44897 17.0705 5.51278 17.2394 5.61787 17.3822L15.6051 30.9491L25.5924 17.3821C25.6974 17.2394 25.7613 17.0705 25.7768 16.8939C25.7924 16.7173 25.7591 16.5398 25.6805 16.3809L22.3715 9.68337H8.83876Z" stroke="#0A2669" stroke-width="1.93325" stroke-linecap="round" stroke-linejoin="round"></path></svg>`,
};

// Contact details, used in the contact section and on the contact page
const contact = {
  email: "info@smeportals.com",
  phone: "+966539411885",
  address: "imam muhammed ibn saud islamic, alfalah district- Riyadh",
  map: "https://www.google.com/maps/search/?api=1&query=Alfalah+District+Riyadh",
};

const socialLinks = [
  { name: "Facebook", image: "facebook-app-symbol.png", link: "https://www.facebook.com/SmePortals" },
  { name: "Behance", image: "behance.png", link: "https://www.behance.net/Portals-sa" },
  { name: "Instagram", image: "instagram.png", link: "https://www.instagram.com/smeportals/" },
  { name: "LinkedIn", image: "linkedin.png", link: "https://www.linkedin.com/company/smeportals/" },
  { name: "Twitter", image: "twitter.png", link: "https://twitter.com/SmePortals" },
];

// Options of the "Services" list in the contact form
const formServices = [
  "Artificial Intelligence",
  "Mobile App Development",
  "Web Design and Development",
  "Customer Relation Management System",
  "Paid Ads Campaigns",
  "Creative Design Services",
  "Social Media Management",
  "Search Engine Optimization",
  "Content Creation",
  "Marketing Consulting Services",
];

const frameworks = ["laravel", "net mvc", "wordPress", "sharePoint"];
