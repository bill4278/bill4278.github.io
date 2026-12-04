// Edit the text between quotation marks. Keep the commas and quotation marks.
// For more examples and publishing instructions, see README.md.
const profile = {
  // 首页大标题分两行；第二行显示为斜体。
  headline: "Imaging the",
  headlineEmphasis: "unseen.",
  intro: "I'm Biao Huang, a postdoctoral research associate at Imperial College London. I develop ultrasound imaging methods to visualise the heart and its microvasculature.",
  email: "b.huang21@imperial.ac.uk",
  scholar: "https://scholar.google.com/citations?hl=en&user=3EHSww8AAAAJ&view_op=list_works&sortby=pubdate",
  researchgate: "https://www.researchgate.net/profile/Biao-Huang-22",
  github: "https://github.com/bill4278",
  linkedin: "https://www.linkedin.com/in/biao-huang-852a5411a/",
  figures: [
    { image: "https://cdn.ncbi.nlm.nih.gov/pmc/blobs/d206/11250254/e86afba1802f/41551_2024_1206_Fig3_HTML.jpg", alt: "In vivo CTCA scans and ultrasound localization microscopy imaging for Patient 1", label: "NATURE BIOMEDICAL ENGINEERING · 2024 · FIG. 3", url: "https://doi.org/10.1038/s41551-024-01206-6" },
    { image: "https://www.jacc.org/cms/10.1016/j.jcmg.2025.06.004/asset/5f480579-e293-4047-b7e7-6bf653b077b4/assets/graphic/gr1.jpg", alt: "Microvasculature visualization and quantification across cardiac phases", label: "JACC: CARDIOVASCULAR IMAGING · 2025 · FIG. 1", url: "https://doi.org/10.1016/j.jcmg.2025.06.004" }
  ],
  research: [
    { number: "01", title: "Cardiac ultrasound", text: "Transthoracic imaging of myocardial microvasculature and perfusion, with a focus on clinical translation." },
    { number: "02", title: "Super-resolution imaging", text: "Ultrasound localisation microscopy, microbubble tracking and quantitative vascular analysis." },
    { number: "03", title: "Ultrafast & 3D imaging", text: "High-frame-rate ultrasound acquisition and processing for cardiac and brain applications." }
  ],
  publications: [
    { year: "2026", title: "Ultrasound localisation microscopy tracks testicular microvascular adaptations to endocrine function in male infertility", authors: "Papanikolaou N, Ya J, Huang B, et al.", venue: "EBioMedicine, 129", note: "Co-first author", doi: "10.1016/j.ebiom.2026.106333" },
    { year: "2025", title: "Multiphase myocardial microvascular flow dynamics revealed by transthoracic ultrasound localization microscopy in HCM and non-HCM patients", authors: "Huang B, Tonko J, et al.", venue: "JACC: Cardiovascular Imaging", note: "", doi: "10.1016/j.jcmg.2025.06.004" },
    { year: "2024", title: "Transthoracic ultrasound localization microscopy of myocardial vasculature in patients", authors: "Yan J, Huang B, et al.", venue: "Nature Biomedical Engineering", note: "Co-first author", doi: "10.1038/s41551-024-01206-6" },
    { year: "2023", title: "Acceleration-Based Kalman Tracking for Super-Resolution Ultrasound Imaging in vivo", authors: "Huang B, Yan J, et al.", venue: "IEEE Transactions on Ultrasonics, Ferroelectrics, and Frequency Control", note: "Co-first author", doi: "10.1109/TUFFC.2023.3326863" },
    { year: "In review", title: "Non-invasive ultrasound localisation microscopy of the endometrial microvasculature identifies women with unexplained recurrent pregnancy loss", authors: "Davies R, Huang B, et al.", venue: "Under review", note: "Co-first author" }
  ],
  // Funding 和 awards：复制一行，再修改日期、名称和说明。
  funding: [
    { date: "2026 — 2029", title: "Graham-Dixon Excellence Award", place: "Research Co-Investigator · Transthoracic super-resolution imaging for coronary microvascular visualization and characterisation." },
    { date: "2026 — 2027", title: "Dame Julia Higgins Engineering Postdoc Collaborative Research Fund", place: "Principal Investigator · A combined ECG–ultrasound framework for cardiac wall motion assessment." }
  ],
  awards: [
    { date: "2023", title: "Poster Session Co-winner", place: "European Symposium on Ultrasound Contrast Imaging" },
    { date: "2022", title: "Challenge Co-winner", place: "International Ultrasonics Symposium" },
    { date: "2016 — 2017", title: "National Scholarship", place: "Central South University" },
    { date: "2014 — 2015", title: "National Scholarship", place: "Central South University" }
  ],
  experience: [
    { date: "2026 — PRESENT", title: "Postdoctoral Research Associate", place: "Imperial College London, UK" },
    { date: "2020 — 2021", title: "Image Processing Intern", place: "Pulse Medical Imaging, Shanghai, China" },
    { date: "2018", title: "Signal Processing Intern", place: "Forssmann Medical Technology, Nanjing, China" }
  ],
  education: [
    { date: "2021 — 2025", title: "PhD, Biomedical Ultrasound Imaging", place: "Imperial College London, UK" },
    { date: "2018 — 2021", title: "MSc, Biomedical Engineering", place: "Shanghai Jiao Tong University, China" },
    { date: "2014 — 2018", title: "BEng, Biomedical Engineering", place: "Central South University, China" }
  ]
};
