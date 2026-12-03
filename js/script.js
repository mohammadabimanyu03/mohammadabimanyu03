const translations = {
  id: {
    navHome:"Beranda",navAbout:"Tentang",navSkills:"Keahlian",navProjects:"Proyek",navExperience:"Pengalaman",navContact:"Kontak",
    heroEyebrow:"PORTOFOLIO DIGITAL",heroGreeting:"Halo, saya",heroRole:"Calon IT Support & Network Technician",
    heroDesc:"Siswa Teknik Komputer dan Jaringan yang tertarik pada pemeliharaan komputer, infrastruktur jaringan, dan teknologi informasi.",
    viewProjects:"Lihat Proyek",downloadCV:"Unduh CV",downloadPortfolio:"Unduh Portofolio",scroll:"GULIR UNTUK MELIHAT",
    aboutKicker:"PROFIL",aboutTitle:"Tentang Saya",aboutSubtitle:"Mengenal latar belakang, minat, dan arah pengembangan saya.",
    aboutLead:"Berorientasi pada pembelajaran dan pemecahan masalah teknologi.",
    aboutText:"Saya merupakan siswa SMKN 2 Kudus dari jurusan Teknik Komputer dan Jaringan. Saya memiliki ketertarikan pada bidang dukungan teknis, pemeliharaan perangkat komputer, serta instalasi dan konfigurasi jaringan. Melalui pembelajaran di sekolah, praktik, dan pengalaman PKL, saya terus mengembangkan kemampuan teknis, ketelitian, dan tanggung jawab dalam menyelesaikan pekerjaan.",
    educationLabel:"Pendidikan",careerLabel:"Target Karier",valueLabel:"Nilai Utama",valueText:"Teliti & bertanggung jawab",valueSub:"Terus belajar dan berkembang",
    skillsKicker:"KOMPETENSI",skillsTitle:"Keahlian & Tools",skillsSubtitle:"Kompetensi teknis yang terus saya latih dan kembangkan.",
    levelIntermediate:"Menengah",levelBasicIntermediate:"Dasar–Menengah",toolsTitle:"Tools & Technologies",toolsSubtitle:"Perangkat dan aplikasi yang pernah digunakan.",
    levelNote:"* Level merupakan perkiraan kemampuan saat ini dan dapat diperbarui sesuai pengalaman.",
    projectsKicker:"KARYA",projectsTitle:"Proyek Pilihan",projectsSubtitle:"Dokumentasi kegiatan praktik dan pekerjaan teknis.",
    project1Title:"Computer Maintenance",project1Desc:"Pemeliharaan perangkat komputer untuk membantu menjaga kondisi dan kinerja hardware maupun software.",
    project2Title:"LAN Cable Crimping",project2Desc:"Pembuatan kabel jaringan menggunakan konektor RJ45 dengan susunan T568B dan pengujian LAN Tester.",
    project3Title:"CCTV Installation",project3Desc:"Kegiatan pemasangan dan pemeliharaan kamera CCTV untuk mendukung sistem pemantauan keamanan.",
    detailLink:"Lihat penjelasan",projectFootnote:"Ganti gambar contoh dengan dokumentasi asli proyek kamu sebelum dipublikasikan.",
    experienceKicker:"PERJALANAN",experienceTitle:"Pengalaman",experienceSubtitle:"Pengalaman praktik dan kegiatan yang membentuk kemampuan saya.",
    internshipType:"PRAKTIK KERJA LAPANGAN",internshipDesc:"Melaksanakan PKL dengan terlibat dalam kegiatan IT Support, seperti pemeliharaan komputer, instalasi printer, crimping kabel LAN, konfigurasi jaringan, serta pemasangan dan pemeriksaan CCTV.",
    ongoing:"PENGALAMAN MANDIRI",businessType:"WIRAUSAHA DIGITAL",businessDesc:"Mengembangkan pengalaman berjualan online, mulai dari pengelolaan produk, pelayanan pelanggan, pengemasan pesanan, hingga mempelajari operasional dan pencatatan usaha.",
    certificateTitle:"Sertifikat & pencapaian",certificateDesc:"Tambahkan sertifikat pelatihan, penghargaan, atau pencapaian yang relevan di bagian ini jika sudah tersedia.",
    contactTitle:"Mari Terhubung.",contactDesc:"Saya terbuka untuk berdiskusi, berbagi pengalaman, dan mengenal kesempatan baru di bidang teknologi informasi.",sendEmail:"Kirim Email",emailLabel:"EMAIL",
    footerText:"Dibuat dengan semangat untuk terus berkembang.",toolsUsed:"Tools yang digunakan"
  },
  en: {
    navHome:"Home",navAbout:"About",navSkills:"Skills",navProjects:"Projects",navExperience:"Experience",navContact:"Contact",
    heroEyebrow:"DIGITAL PORTFOLIO",heroGreeting:"Hello, I'm",heroRole:"Aspiring IT Support & Network Technician",
    heroDesc:"A Computer and Network Engineering student interested in computer maintenance, network infrastructure, and information technology.",
    viewProjects:"View Projects",downloadCV:"Download CV",downloadPortfolio:"Download Portfolio",scroll:"SCROLL TO EXPLORE",
    aboutKicker:"PROFILE",aboutTitle:"About Me",aboutSubtitle:"A look at my background, interests, and professional direction.",
    aboutLead:"Focused on continuous learning and solving technology-related problems.",
    aboutText:"I am a student at SMKN 2 Kudus, majoring in Computer and Network Engineering. I am interested in technical support, computer maintenance, and network installation and configuration. Through school learning, hands-on practice, and internship experience, I continue to develop my technical skills, attention to detail, and sense of responsibility.",
    educationLabel:"Education",careerLabel:"Career Goal",valueLabel:"Core Value",valueText:"Detail-oriented & responsible",valueSub:"Always learning and improving",
    skillsKicker:"COMPETENCIES",skillsTitle:"Skills & Tools",skillsSubtitle:"Technical competencies that I continuously practice and develop.",
    levelIntermediate:"Intermediate",levelBasicIntermediate:"Beginner–Intermediate",toolsTitle:"Tools & Technologies",toolsSubtitle:"Tools and applications I have worked with.",
    levelNote:"* Skill levels are estimates of my current abilities and can be updated as I gain experience.",
    projectsKicker:"MY WORK",projectsTitle:"Selected Projects",projectsSubtitle:"Documentation of practical activities and technical work.",
    project1Title:"Computer Maintenance",project1Desc:"Maintaining computer devices to help preserve hardware and software condition and performance.",
    project2Title:"LAN Cable Crimping",project2Desc:"Creating network cables using RJ45 connectors with the T568B wiring standard and testing them with a LAN tester.",
    project3Title:"CCTV Installation",project3Desc:"Installing and maintaining CCTV cameras to support security monitoring systems.",
    detailLink:"View details",projectFootnote:"Replace the sample images with your actual project documentation before publishing.",
    experienceKicker:"JOURNEY",experienceTitle:"Experience",experienceSubtitle:"Practical experience and activities that have shaped my skills.",
    internshipType:"INTERNSHIP",internshipDesc:"Completed an internship involving IT Support activities, including computer maintenance, printer installation, LAN cable crimping, network configuration, and CCTV installation and inspection.",
    ongoing:"INDEPENDENT EXPERIENCE",businessType:"DIGITAL ENTREPRENEURSHIP",businessDesc:"Gained online business experience through product management, customer service, order packaging, and learning day-to-day operations and business record keeping.",
    certificateTitle:"Certificates & achievements",certificateDesc:"Add relevant training certificates, awards, or achievements here when available.",
    contactTitle:"Let's Connect.",contactDesc:"I am open to discussions, sharing experiences, and exploring new opportunities in information technology.",sendEmail:"Send an Email",emailLabel:"EMAIL",
    footerText:"Built with a passion for continuous growth.",toolsUsed:"Tools used"
  }
};

const projectDetails = {
  id: {
    1:{title:"Computer Maintenance",description:"Kegiatan pemeliharaan komputer dilakukan dengan memeriksa kondisi perangkat, membersihkan komponen sesuai kebutuhan, serta memastikan sistem operasi dan perangkat pendukung berjalan dengan baik. Kegiatan ini membantu menjaga performa dan mengidentifikasi masalah sejak awal.",tools:"PC / laptop, Windows, obeng, alat pembersih, dan aplikasi pemeriksaan sistem."},
    2:{title:"LAN Cable Crimping",description:"Proyek ini meliputi persiapan kabel UTP, pengupasan bagian luar kabel, penyusunan warna sesuai standar T568B, pemasangan konektor RJ45 menggunakan tang crimping, kemudian pengujian koneksi menggunakan LAN Tester.",tools:"Kabel UTP, konektor RJ45, tang crimping, dan LAN Tester."},
    3:{title:"CCTV Installation",description:"Kegiatan pemasangan dan pemeliharaan CCTV mencakup penyiapan kamera, pemasangan pada titik yang ditentukan, pemeriksaan koneksi dan catu daya, serta pengecekan tampilan kamera agar area pemantauan terlihat dengan baik.",tools:"IP Camera, DVR/NVR, kabel jaringan, konektor, adaptor, dan monitor."}
  },
  en: {
    1:{title:"Computer Maintenance",description:"Computer maintenance involves checking device conditions, cleaning components when needed, and ensuring that the operating system and supporting devices work properly. These activities help maintain performance and identify issues early.",tools:"PC / laptop, Windows, screwdriver, cleaning tools, and system diagnostic applications."},
    2:{title:"LAN Cable Crimping",description:"This project includes preparing UTP cable, stripping the outer jacket, arranging the wires according to the T568B standard, attaching the RJ45 connector with a crimping tool, and testing the cable using a LAN tester.",tools:"UTP cable, RJ45 connector, crimping tool, and LAN tester."},
    3:{title:"CCTV Installation",description:"CCTV installation and maintenance include preparing the camera, mounting it at the designated location, checking network and power connections, and verifying the camera view to ensure the monitored area is visible.",tools:"IP camera, DVR/NVR, network cable, connectors, power adapter, and monitor."}
  }
};

let currentLang = "id";
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  langToggle.textContent = lang === "id" ? "EN" : "ID";
  langToggle.setAttribute("aria-label", lang === "id" ? "Switch to English" : "Beralih ke Bahasa Indonesia");
  document.title = lang === "id" ? "Abimanyu Fargaf | Portofolio IT" : "Abimanyu Fargaf | IT Portfolio";
  try { localStorage.setItem("portfolio-language", lang); } catch (_) {}
}
langToggle.addEventListener("click", () => setLanguage(currentLang === "id" ? "en" : "id"));

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const dialog = document.getElementById("projectDialog");
document.querySelectorAll(".project-detail").forEach(button => {
  button.addEventListener("click", () => {
    const data = projectDetails[currentLang][button.dataset.project];
    document.getElementById("dialogTitle").textContent = data.title;
    document.getElementById("dialogDescription").textContent = data.description;
    document.getElementById("dialogTools").textContent = data.tools;
    document.getElementById("dialogKicker").textContent = currentLang === "id" ? "DETAIL PROYEK" : "PROJECT DETAILS";
    dialog.showModal();
  });
});
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
document.getElementById("year").textContent = new Date().getFullYear();

try {
  const savedLang = localStorage.getItem("portfolio-language");
  if (savedLang === "en") setLanguage("en");
} catch (_) {}
