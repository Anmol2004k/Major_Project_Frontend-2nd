// College & Courses Explorer Data
const collegesWithCourses = [
    {
        name: "GVMITM Girls College, Sonipat",
        city: "Sonipat",
        state: "Haryana",
        type: "Private",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: true,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Commerce", category: "non-technical" },
            { name: "Business Administration", category: "non-technical" },
            { name: "Arts", category: "non-technical" },
            { name: "Journalism", category: "non-technical" }
        ]
    },
    {
        name: "O.P. Jindal Global University",
        city: "Sonipat",
        state: "Haryana",
        type: "Private",
        budget: "High",
        placement: 4,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Law", category: "non-technical" },
            { name: "International Affairs", category: "non-technical" },
            { name: "Business Administration", category: "non-technical" },
            { name: "Journalism", category: "non-technical" },
            { name: "Arts", category: "non-technical" }
        ]
    },
    {
        name: "Deenbandhu Chhotu Ram University of Science & Technology",
        city: "Sonipat",
        state: "Haryana",
        type: "Government",
        budget: "Low",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Agriculture", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Panipat Institute of Engineering & Technology",
        city: "Panipat",
        state: "Haryana",
        type: "Private",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" }
        ]
    },
    {
        name: "Delhi Technological University",
        city: "Delhi",
        state: "Delhi",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Netaji Subhas University of Technology",
        city: "Delhi",
        state: "Delhi",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" }
        ]
    },
    {
        name: "Guru Gobind Singh Indraprastha University",
        city: "Delhi",
        state: "Delhi",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Medical", category: "technical" },
            { name: "Nursing", category: "technical" },
            { name: "Law", category: "non-technical" },
            { name: "Business Administration", category: "non-technical" }
        ]
    },
    {
        name: "Manav Rachna International Institute of Research and Studies",
        city: "Gurgaon",
        state: "Haryana",
        type: "Private",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Business Administration", category: "non-technical" },
            { name: "Commerce", category: "non-technical" }
        ]
    },
    {
        name: "Amity University Gurgaon",
        city: "Gurgaon",
        state: "Haryana",
        type: "Private",
        budget: "High",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Biotechnology", category: "technical" },
            { name: "Business Administration", category: "non-technical" },
            { name: "Law", category: "non-technical" },
            { name: "Journalism", category: "non-technical" }
        ]
    },
    {
        name: "IIT Bombay",
        city: "Mumbai",
        state: "Maharashtra",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Chemical Engineering", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Mumbai University",
        city: "Mumbai",
        state: "Maharashtra",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Commerce", category: "non-technical" },
            { name: "Arts", category: "non-technical" },
            { name: "Law", category: "non-technical" },
            { name: "Journalism", category: "non-technical" }
        ]
    },
    {
        name: "IIT Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Data Science", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "PES University",
        city: "Bangalore",
        state: "Karnataka",
        type: "Private",
        budget: "High",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Data Science", category: "technical" },
            { name: "Business Administration", category: "non-technical" }
        ]
    },
    {
        name: "IIT Madras",
        city: "Chennai",
        state: "Tamil Nadu",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Biotechnology", category: "technical" },
            { name: "Data Science", category: "technical" }
        ]
    },
    {
        name: "Anna University",
        city: "Chennai",
        state: "Tamil Nadu",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Commerce", category: "non-technical" }
        ]
    },
    {
        name: "IIT Kharagpur",
        city: "Kolkata",
        state: "West Bengal",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Agriculture", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Jadavpur University",
        city: "Kolkata",
        state: "West Bengal",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Arts", category: "non-technical" },
            { name: "Commerce", category: "non-technical" }
        ]
    },
    {
        name: "Pune University",
        city: "Pune",
        state: "Maharashtra",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Commerce", category: "non-technical" },
            { name: "Arts", category: "non-technical" }
        ]
    },
    {
        name: "Symbiosis International University",
        city: "Pune",
        state: "Maharashtra",
        type: "Private",
        budget: "High",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Business Administration", category: "non-technical" },
            { name: "Law", category: "non-technical" },
            { name: "Journalism", category: "non-technical" },
            { name: "Hotel Management", category: "non-technical" }
        ]
    },
    {
        name: "IIT Hyderabad",
        city: "Hyderabad",
        state: "Telangana",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Biotechnology", category: "technical" },
            { name: "Data Science", category: "technical" }
        ]
    },
    {
        name: "BITS Pilani",
        city: "Jaipur",
        state: "Rajasthan",
        type: "Private",
        budget: "High",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Chemical Engineering", category: "technical" },
            { name: "Pharmacy", category: "technical" }
        ]
    },
    {
        name: "IIT Kanpur",
        city: "Lucknow",
        state: "Uttar Pradesh",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Chemical Engineering", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Patna University",
        city: "Patna",
        state: "Bihar",
        type: "Government",
        budget: "Low",
        placement: 3,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Information Technology", category: "technical" },
            { name: "Commerce", category: "non-technical" },
            { name: "Arts", category: "non-technical" },
            { name: "Law", category: "non-technical" }
        ]
    },
    {
        name: "Punjab Engineering College",
        city: "Chandigarh",
        state: "Chandigarh",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" }
        ]
    },
    {
        name: "IIT Gandhinagar",
        city: "Ahmedabad",
        state: "Gujarat",
        type: "Government",
        budget: "Low",
        placement: 5,
        isTopRanked: true,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Chemical Engineering", category: "technical" },
            { name: "Biotechnology", category: "technical" }
        ]
    },
    {
        name: "Indore Institute of Science and Technology",
        city: "Indore",
        state: "Madhya Pradesh",
        type: "Private",
        budget: "Medium",
        placement: 3,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" }
        ]
    },
    {
        name: "Maulana Azad National Institute of Technology",
        city: "Bhopal",
        state: "Madhya Pradesh",
        type: "Government",
        budget: "Medium",
        placement: 4,
        isTopRanked: false,
        isOurCollege: false,
        courses: [
            { name: "Computer Science", category: "technical" },
            { name: "Mechanical Engineering", category: "technical" },
            { name: "Electrical Engineering", category: "technical" },
            { name: "Civil Engineering", category: "technical" },
            { name: "Information Technology", category: "technical" }
        ]
    }
];

// Legacy College Data (keeping for compatibility)
const colleges = [
    {
        name: "O.P. Jindal Global University",
        city: "Sonipat",
        type: "Private",
        budget: "Above ₹3 Lakhs",
        placement: "5★ Excellent",
        isTopRanked: true
    },
    {
        name: "Deenbandhu Chhotu Ram University of Science & Technology",
        city: "Sonipat",
        type: "Government",
        budget: "Below ₹50,000",
        placement: "4★ Good",
        isTopRanked: false
    },
    {
        name: "Panipat Institute of Engineering & Technology",
        city: "Panipat",
        type: "Private",
        budget: "₹1–3 Lakhs",
        placement: "4★ Good",
        isTopRanked: false
    }
];

// Testimonials Data
const testimonialsData = [
    {
        name: "Riya Sharma",
        photo: "RS",
        review: "This website helped me choose the right college. I am so grateful for the guidance! The career guidance feature cleared my confusion and showed me the perfect path for my future.",
        rating: 5
    },
    {
        name: "Amit Verma",
        photo: "AV",
        review: "Thanks to this platform, I found the perfect course for my career. The college finder helped me discover amazing options I never knew existed. Highly recommended!",
        rating: 5
    },
    {
        name: "Priya Singh",
        photo: "PS",
        review: "The career guidance feature cleared my confusion and showed me the right path. Now I'm studying exactly what I love and feel confident about my future.",
        rating: 5
    }
];

// Career Guidance Data
const careerPathData = {
    "Arts": {
        "History": [
            { name: "BA History", description: "Bachelor of Arts in History with focus on ancient and modern civilizations" },
            { name: "Archaeology", description: "Study of human history through excavation and analysis of artifacts" },
            { name: "Museology", description: "Museum studies and cultural heritage management" },
            { name: "Civil Services Prep", description: "Preparation for government administrative services" },
            { name: "Journalism", description: "News reporting and media communication with historical perspective" }
        ],
        "Fashion": [
            { name: "BA Fashion Designing", description: "Creative design and development of clothing and accessories" },
            { name: "Textile Designing", description: "Design and creation of fabrics and textile patterns" },
            { name: "Fine Arts", description: "Creative expression through various artistic mediums" }
        ],
        "Literature": [
            { name: "BA English Literature", description: "Study of English language and literary works" },
            { name: "BA Hindi Literature", description: "Study of Hindi language and cultural literature" },
            { name: "Comparative Literature", description: "Analysis of literature across different cultures" }
        ],
        "Psychology": [
            { name: "BA Psychology", description: "Study of human mind and behavior patterns" },
            { name: "BA Sociology", description: "Study of human society and social relationships" },
            { name: "BA Philosophy", description: "Critical thinking and philosophical inquiry" }
        ]
    },
    "Science-Medical": {
        "Agriculture": [
            { name: "B.Sc Agriculture", description: "Comprehensive study of farming and agricultural sciences" },
            { name: "Food Technology", description: "Food processing and preservation techniques" },
            { name: "Agro-Biotech", description: "Biotechnology applications in agriculture" },
            { name: "Horticulture", description: "Study of garden cultivation and plant management" }
        ],
        "Medical": [
            { name: "MBBS", description: "Bachelor of Medicine and Bachelor of Surgery" },
            { name: "BDS", description: "Bachelor of Dental Surgery" },
            { name: "BAMS", description: "Bachelor of Ayurvedic Medicine and Surgery" },
            { name: "BHMS", description: "Bachelor of Homeopathic Medicine and Surgery" }
        ],
        "Nursing": [
            { name: "B.Sc Nursing", description: "Professional nursing and healthcare practices" },
            { name: "GNM", description: "General Nursing and Midwifery" },
            { name: "ANM", description: "Auxiliary Nurse and Midwifery" }
        ],
        "Pharmacy": [
            { name: "B.Pharm", description: "Pharmaceutical sciences and drug development" },
            { name: "D.Pharm", description: "Diploma in Pharmacy" }
        ]
    },
    "Science-Non-Medical": {
        "Data Science": [
            { name: "B.Tech CSE (Data Science)", description: "Computer Science with specialization in Data Science" },
            { name: "B.Sc Data Analytics", description: "Statistical analysis and data interpretation" },
            { name: "AI Specialist", description: "Artificial Intelligence and Machine Learning" },
            { name: "Software Engineering", description: "Software development and programming" }
        ],
        "Polytechnic": [
            { name: "Diploma in Civil Engineering", description: "Infrastructure and construction engineering" },
            { name: "Diploma in Mechanical Engineering", description: "Mechanical systems and machinery" },
            { name: "Diploma in Electrical Engineering", description: "Electrical systems and power engineering" },
            { name: "Diploma in Computer Engineering", description: "Computer hardware and software systems" }
        ],
        "Engineering": [
            { name: "B.Tech Computer Science", description: "Computer Science and Engineering" },
            { name: "B.Tech Mechanical Engineering", description: "Mechanical Engineering and Design" },
            { name: "B.Tech Electrical Engineering", description: "Electrical Engineering and Power Systems" },
            { name: "B.Tech Civil Engineering", description: "Civil Engineering and Infrastructure" }
        ],
        "Biotechnology": [
            { name: "B.Tech Biotechnology", description: "Biotechnology and genetic engineering" },
            { name: "B.Sc Biotechnology", description: "Biological technology applications" },
            { name: "B.Sc Microbiology", description: "Study of microorganisms and their effects" }
        ]
    },
    "Commerce": {
        "Law": [
            { name: "B.Com LLB", description: "Commerce with Law degree for corporate legal practice" },
            { name: "Corporate Law", description: "Business and corporate legal frameworks" },
            { name: "CA Foundation", description: "Chartered Accountancy foundation course" },
            { name: "CS Foundation", description: "Company Secretary foundation course" }
        ],
        "Hotel Management": [
            { name: "BHM", description: "Bachelor of Hotel Management and Tourism" },
            { name: "Tourism Studies", description: "Tourism industry and travel management" },
            { name: "Culinary Arts", description: "Professional cooking and food preparation" },
            { name: "Event Management", description: "Planning and organizing events and functions" }
        ],
        "Business": [
            { name: "BBA", description: "Bachelor of Business Administration" },
            { name: "B.Com", description: "Bachelor of Commerce with accounting focus" },
            { name: "BBA Finance", description: "Business Administration with Finance specialization" },
            { name: "BBA Marketing", description: "Business Administration with Marketing focus" }
        ],
        "Accounting": [
            { name: "B.Com Accounting", description: "Commerce with specialized accounting practices" },
            { name: "B.Com Taxation", description: "Commerce with tax law and practices" },
            { name: "B.Com Banking", description: "Commerce with banking and finance focus" }
        ]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initFormValidation();
    initChatFunctionality();
    initMobileMenu();
    initCollegeFinder();
    initCollegeCoursesExplorer();
    initCareerGuidance();
    initTestimonials();
    
    // Initialize career testimonials if on career guidance page
    if (window.location.pathname.includes('career-guidance.html')) {
        initCareerTestimonials();
    }
    
    // Initialize about page functionality if on about page
    if (window.location.pathname.includes('about.html')) {
        initAboutPage();
    }
});

// Navigation Functions
function initNavigation() {
    // Set active navigation based on current page
    setActiveNavigation();
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu Functions
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Form Validation Functions
function initFormValidation() {
    // Scholarship forms validation
    const studentForm = document.getElementById('studentForm');
    const parentForm = document.getElementById('parentForm');
    const contactForm = document.getElementById('contactForm');
    
    if (studentForm) {
        studentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateScholarshipForm(this, 'student')) {
                showSuccessMessage('Student scholarship application submitted successfully!');
                this.reset();
                clearFormErrors('student');
            }
        });
    }
    
    if (parentForm) {
        parentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateScholarshipForm(this, 'parent')) {
                showSuccessMessage('Parent support form submitted successfully!');
                this.reset();
                clearFormErrors('parent');
            }
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateContactForm()) {
                showSuccessMessage('Message sent successfully! We\'ll get back to you soon.');
                contactForm.reset();
                clearContactFormErrors();
            }
        });
    }
}

function validateScholarshipForm(form, type) {
    let isValid = true;
    const prefix = type;
    
    // Validate name
    const nameField = form.querySelector(`#${prefix}Name`);
    if (!nameField.value.trim()) {
        showFieldError(`${prefix}NameError`, 'Name is required');
        isValid = false;
    } else if (nameField.value.trim().length < 2) {
        showFieldError(`${prefix}NameError`, 'Name must be at least 2 characters');
        isValid = false;
    } else {
        clearFieldError(`${prefix}NameError`);
    }
    
    // Validate email
    const emailField = form.querySelector(`#${prefix}Email`);
    if (!emailField.value.trim()) {
        showFieldError(`${prefix}EmailError`, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(emailField.value)) {
        showFieldError(`${prefix}EmailError`, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError(`${prefix}EmailError`);
    }
    
    // Validate course/occupation
    const courseField = form.querySelector(`#${prefix}${type === 'student' ? 'Course' : 'Occupation'}`);
    if (!courseField.value.trim()) {
        showFieldError(`${prefix}${type === 'student' ? 'Course' : 'Occupation'}Error`, `${type === 'student' ? 'Course' : 'Occupation'} is required`);
        isValid = false;
    } else {
        clearFieldError(`${prefix}${type === 'student' ? 'Course' : 'Occupation'}Error`);
    }
    
    // Validate reason/support
    const reasonField = form.querySelector(`#${prefix}${type === 'student' ? 'Reason' : 'Support'}`);
    if (!reasonField.value.trim()) {
        showFieldError(`${prefix}${type === 'student' ? 'Reason' : 'Support'}Error`, `${type === 'student' ? 'Reason' : 'Support'} is required`);
        isValid = false;
    } else if (reasonField.value.trim().length < 10) {
        showFieldError(`${prefix}${type === 'student' ? 'Reason' : 'Support'}Error`, `${type === 'student' ? 'Reason' : 'Support'} must be at least 10 characters`);
        isValid = false;
    } else {
        clearFieldError(`${prefix}${type === 'student' ? 'Reason' : 'Support'}Error`);
    }
    
    return isValid;
}

function validateContactForm() {
    let isValid = true;
    
    // Validate name
    const nameField = document.getElementById('contactName');
    if (!nameField.value.trim()) {
        showFieldError('contactNameError', 'Name is required');
        isValid = false;
    } else {
        clearFieldError('contactNameError');
    }
    
    // Validate email
    const emailField = document.getElementById('contactEmail');
    if (!emailField.value.trim()) {
        showFieldError('contactEmailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(emailField.value)) {
        showFieldError('contactEmailError', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('contactEmailError');
    }
    
    // Validate message
    const messageField = document.getElementById('contactMessage');
    if (!messageField.value.trim()) {
        showFieldError('contactMessageError', 'Message is required');
        isValid = false;
    } else if (messageField.value.trim().length < 10) {
        showFieldError('contactMessageError', 'Message must be at least 10 characters');
        isValid = false;
    } else {
        clearFieldError('contactMessageError');
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearFieldError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearFormErrors(type) {
    const prefix = type;
    const fields = ['Name', 'Email', 'Course', 'Reason', 'Occupation', 'Support'];
    
    fields.forEach(field => {
        const errorId = `${prefix}${field}Error`;
        clearFieldError(errorId);
    });
}

function clearContactFormErrors() {
    const fields = ['contactNameError', 'contactEmailError', 'contactMessageError'];
    fields.forEach(field => clearFieldError(field));
}

function showSuccessMessage(message) {
    // Create success alert
    const alert = document.createElement('div');
    alert.className = 'success-alert';
    alert.innerHTML = `
        <div class="alert-content">
            <span class="alert-icon">✅</span>
            <span class="alert-message">${message}</span>
            <button class="alert-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Style the alert
    alert.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(alert);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alert.parentElement) {
            alert.remove();
        }
    }, 5000);
}

// Chat Functionality
function initChatFunctionality() {
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (chatForm && chatInput && chatMessages) {
        chatForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const message = chatInput.value.trim();
            if (message) {
                sendMessage(message);
                chatInput.value = '';
            }
        });
        
        // Allow Enter key to send message
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                const message = this.value.trim();
                if (message) {
                    sendMessage(message);
                    this.value = '';
                }
            }
        });
    }
}

function sendMessage(message) {
    const chatMessages = document.getElementById('chatMessages');
    
    // Add user message
    addMessageToChat('user', message);
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
        hideTypingIndicator();
        const aiResponse = generateAIResponse(message);
        addMessageToChat('ai', aiResponse);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
}

function addMessageToChat(sender, message) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.className = `message ${sender}-message`;
    messageDiv.innerHTML = `
        <div class="message-avatar">${sender === 'ai' ? '🤖' : '👤'}</div>
        <div class="message-content">
            ${sender === 'ai' ? formatAIResponse(message) : `<p>${escapeHtml(message)}</p>`}
        </div>
        <div class="message-time">${timestamp}</div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator-message';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function formatAIResponse(response) {
    // Convert markdown-like formatting to HTML
    let formatted = response
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
    
    // If response contains bullet points, format them
    if (response.includes('•') || response.includes('-')) {
        formatted = formatted.replace(/([•\-])\s*(.*?)(?=<br>|$)/g, '<li>$2</li>');
        formatted = formatted.replace(/(<li>.*?<\/li>)/s, '<ul>$1</ul>');
    }
    
    return `<p>${formatted}</p>`;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Simple response logic (replace with actual AI API call)
    if (message.includes('scholarship') || message.includes('financial aid')) {
        return `Here are some great scholarship opportunities for you:

• **Merit-based scholarships** - Based on academic achievement
• **Need-based grants** - Federal and state financial aid
• **Private scholarships** - From organizations and companies
• **College-specific aid** - Direct from your chosen institution

Would you like me to help you find specific scholarships for your field of study?`;
    }
    
    if (message.includes('college application') || message.includes('apply')) {
        return `The college application process involves several key steps:

**1. Research & Selection**
• Identify your target schools
• Review admission requirements
• Check application deadlines

**2. Prepare Materials**
• High school transcripts
• Standardized test scores
• Letters of recommendation
• Personal essay/statement

**3. Submit Applications**
• Common App or school-specific forms
• Application fees
• Supplemental materials

Would you like me to elaborate on any specific step?`;
    }
    
    if (message.includes('essay') || message.includes('personal statement')) {
        return `Writing a compelling college essay is crucial! Here are some tips:

**Key Elements:**
• **Authentic voice** - Be yourself, not who you think they want
• **Specific examples** - Show, don't just tell
• **Clear structure** - Introduction, body, conclusion
• **Personal growth** - Demonstrate learning and development

**Common Topics:**
• Overcoming challenges
• Significant experiences
• Academic interests
• Community involvement

**Writing Process:**
1. Brainstorm ideas
2. Create an outline
3. Write multiple drafts
4. Get feedback
5. Revise and polish

Would you like help brainstorming essay topics or reviewing your draft?`;
    }
    
    if (message.includes('study') || message.includes('academic')) {
        return `Great question about academic success! Here are some proven study strategies:

**Effective Study Methods:**
• **Active learning** - Summarize, question, explain concepts
• **Spaced repetition** - Review material over time
• **Pomodoro technique** - 25-minute focused sessions
• **Mind mapping** - Visual organization of information

**Study Environment:**
• Quiet, distraction-free space
• Good lighting and comfortable seating
• All necessary materials within reach
• Regular breaks every 45-60 minutes

**Time Management:**
• Create a study schedule
• Prioritize difficult subjects
• Use a planner or digital tools
• Balance study with rest

What specific subject or study challenge would you like help with?`;
    }
    
    if (message.includes('fafsa') || message.includes('financial aid application')) {
        return `FAFSA (Free Application for Federal Student Aid) is essential for financial aid! Here's what you need to know:

**What is FAFSA?**
• Free application for federal financial aid
• Required for grants, work-study, and loans
• Available October 1st each year

**Required Information:**
• Social Security Number
• Federal tax returns
• Bank statements
• Investment records
• Driver's license

**Key Deadlines:**
• **Federal deadline**: June 30th
• **State deadlines**: Vary by state (often earlier)
• **College deadlines**: Check with each school

**Tips for Success:**
• File as early as possible
• Use the IRS Data Retrieval Tool
• Double-check all information
• Keep copies of everything

Would you like help with specific FAFSA questions or finding your state's deadline?`;
    }
    
    // Default response
    return `Thank you for your question! I'm here to help with college applications, scholarships, academic planning, and more. 

Could you please be more specific about what you'd like to know? For example:
• "What scholarships are available for computer science majors?"
• "How do I write a college essay?"
• "What's the FAFSA deadline?"
• "How can I improve my study habits?"

I'm here to provide detailed, helpful guidance for your educational journey!`;
}

// College & Courses Explorer Functions
function initCollegeCoursesExplorer() {
    // Initial display of all colleges
    displayExplorerColleges(collegesWithCourses);
    
    // Add event listeners to filters
    const cityFilter = document.getElementById('explorerCityFilter');
    const budgetFilter = document.getElementById('explorerBudgetFilter');
    const placementFilter = document.getElementById('explorerPlacementFilter');
    const governmentCheck = document.getElementById('explorerGovernmentCheck');
    const privateCheck = document.getElementById('explorerPrivateCheck');
    const topRankedCheck = document.getElementById('explorerTopRankedCheck');
    const clearFiltersBtn = document.getElementById('explorerClearFilters');
    const resetFiltersBtn = document.getElementById('explorerResetFilters');
    
    // Course category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            toggleCourseSubcategories(this.dataset.category);
        });
    });
    
    // Course checkboxes
    const courseCheckboxes = document.querySelectorAll('.course-checkbox');
    courseCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filterExplorerColleges);
    });
    
    // View options
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            toggleViewMode(this.dataset.view);
        });
    });
    
    if (cityFilter) cityFilter.addEventListener('change', filterExplorerColleges);
    if (budgetFilter) budgetFilter.addEventListener('change', filterExplorerColleges);
    if (placementFilter) placementFilter.addEventListener('change', filterExplorerColleges);
    if (governmentCheck) governmentCheck.addEventListener('change', filterExplorerColleges);
    if (privateCheck) privateCheck.addEventListener('change', filterExplorerColleges);
    if (topRankedCheck) topRankedCheck.addEventListener('change', filterExplorerColleges);
    if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearExplorerFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetExplorerFilters);
}

function toggleCourseSubcategories(category) {
    const technicalCourses = document.getElementById('technicalCourses');
    const nonTechnicalCourses = document.getElementById('nonTechnicalCourses');
    
    if (category === 'all') {
        technicalCourses.style.display = 'block';
        nonTechnicalCourses.style.display = 'block';
    } else if (category === 'technical') {
        technicalCourses.style.display = 'block';
        nonTechnicalCourses.style.display = 'none';
    } else if (category === 'non-technical') {
        technicalCourses.style.display = 'none';
        nonTechnicalCourses.style.display = 'block';
    }
}

function toggleViewMode(view) {
    const collegesGrid = document.getElementById('explorerCollegesGrid');
    if (view === 'list') {
        collegesGrid.classList.add('list-view');
    } else {
        collegesGrid.classList.remove('list-view');
    }
}

function filterExplorerColleges() {
    const cityFilter = document.getElementById('explorerCityFilter');
    const budgetFilter = document.getElementById('explorerBudgetFilter');
    const placementFilter = document.getElementById('explorerPlacementFilter');
    const governmentCheck = document.getElementById('explorerGovernmentCheck');
    const privateCheck = document.getElementById('explorerPrivateCheck');
    const topRankedCheck = document.getElementById('explorerTopRankedCheck');
    
    const selectedCity = cityFilter ? cityFilter.value : '';
    const selectedBudget = budgetFilter ? budgetFilter.value : '';
    const selectedPlacement = placementFilter ? placementFilter.value : '';
    const isGovernmentChecked = governmentCheck ? governmentCheck.checked : false;
    const isPrivateChecked = privateCheck ? privateCheck.checked : false;
    const isTopRankedChecked = topRankedCheck ? topRankedCheck.checked : false;
    
    // Get selected courses
    const selectedCourses = [];
    const courseCheckboxes = document.querySelectorAll('.course-checkbox:checked');
    courseCheckboxes.forEach(checkbox => {
        selectedCourses.push(checkbox.value);
    });
    
    let filteredColleges = collegesWithCourses.filter(college => {
        // City filter
        if (selectedCity && college.city !== selectedCity) return false;
        
        // Budget filter
        if (selectedBudget && college.budget !== selectedBudget) return false;
        
        // Placement filter
        if (selectedPlacement && college.placement < parseInt(selectedPlacement)) return false;
        
        // Type filters
        let typeMatches = false;
        if (isGovernmentChecked && college.type === 'Government') typeMatches = true;
        if (isPrivateChecked && college.type === 'Private') typeMatches = true;
        if (isTopRankedChecked && college.isTopRanked) typeMatches = true;
        
        // If no type filters are selected, show all
        if (!isGovernmentChecked && !isPrivateChecked && !isTopRankedChecked) {
            typeMatches = true;
        }
        
        // Course filter
        if (selectedCourses.length > 0) {
            const collegeCourseNames = college.courses.map(course => course.name);
            const hasMatchingCourse = selectedCourses.some(selectedCourse => 
                collegeCourseNames.includes(selectedCourse)
            );
            if (!hasMatchingCourse) return false;
        }
        
        return typeMatches;
    });
    
    displayExplorerColleges(filteredColleges);
    updateExplorerResultsCount(filteredColleges.length);
}

function displayExplorerColleges(collegesToShow) {
    const collegesGrid = document.getElementById('explorerCollegesGrid');
    const noResults = document.getElementById('explorerNoResults');
    
    if (!collegesGrid) return;
    
    if (collegesToShow.length === 0) {
        collegesGrid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    collegesGrid.style.display = 'grid';
    if (noResults) noResults.style.display = 'none';
    
    collegesGrid.innerHTML = collegesToShow.map(college => createExplorerCollegeCard(college)).join('');
}

function createExplorerCollegeCard(college) {
    const typeClass = college.type.toLowerCase().replace(' ', '-');
    const isTopRanked = college.isTopRanked;
    const isOurCollege = college.isOurCollege;
    
    const coursesList = college.courses.map(course => {
        const categoryClass = course.category === 'technical' ? 'technical' : 'non-technical';
        return `<span class="course-tag ${categoryClass}">${course.name}</span>`;
    }).join('');
    
    return `
        <div class="explorer-college-card ${isOurCollege ? 'our-college' : ''}">
            ${isOurCollege ? '<span class="our-college-badge">Our College</span>' : ''}
            <div class="explorer-college-header">
                <h3 class="explorer-college-name">${college.name}</h3>
                <span class="explorer-college-type ${typeClass}">${college.type}</span>
            </div>
            <div class="explorer-college-location">
                <span class="explorer-college-location-icon">📍</span>
                <span>${college.city}, ${college.state}</span>
            </div>
            <div class="explorer-college-details">
                <div class="explorer-college-detail">
                    <span class="explorer-college-detail-icon">💰</span>
                    <span>${college.budget} Budget</span>
                </div>
                <div class="explorer-college-detail">
                    <span class="explorer-college-detail-icon">⭐</span>
                    <span>${college.placement}/5 Rating</span>
                </div>
                ${isTopRanked ? `
                <div class="explorer-college-detail">
                    <span class="explorer-college-detail-icon">🏆</span>
                    <span>Top Ranked</span>
                </div>
                ` : ''}
            </div>
            <div class="explorer-college-courses">
                <h5>Available Courses (${college.courses.length})</h5>
                <div class="courses-list">
                    ${coursesList}
                </div>
            </div>
        </div>
    `;
}

function updateExplorerResultsCount(count) {
    const resultsCount = document.getElementById('explorerResultsCount');
    const resultsSummary = document.getElementById('explorerResultsSummary');
    
    if (resultsCount) {
        if (count === collegesWithCourses.length) {
            resultsCount.textContent = 'Showing all colleges';
        } else {
            resultsCount.textContent = `Showing ${count} of ${collegesWithCourses.length} colleges`;
        }
    }
    
    if (resultsSummary) {
        resultsSummary.textContent = `${count} colleges found`;
    }
}

function clearExplorerFilters() {
    const cityFilter = document.getElementById('explorerCityFilter');
    const budgetFilter = document.getElementById('explorerBudgetFilter');
    const placementFilter = document.getElementById('explorerPlacementFilter');
    const governmentCheck = document.getElementById('explorerGovernmentCheck');
    const privateCheck = document.getElementById('explorerPrivateCheck');
    const topRankedCheck = document.getElementById('explorerTopRankedCheck');
    
    if (cityFilter) cityFilter.value = '';
    if (budgetFilter) budgetFilter.value = '';
    if (placementFilter) placementFilter.value = '';
    if (governmentCheck) governmentCheck.checked = false;
    if (privateCheck) privateCheck.checked = false;
    if (topRankedCheck) topRankedCheck.checked = false;
    
    // Clear course checkboxes
    const courseCheckboxes = document.querySelectorAll('.course-checkbox');
    courseCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => tab.classList.remove('active'));
    document.querySelector('[data-category="all"]').classList.add('active');
    toggleCourseSubcategories('all');
    
    displayExplorerColleges(collegesWithCourses);
    updateExplorerResultsCount(collegesWithCourses.length);
}

function resetExplorerFilters() {
    clearExplorerFilters();
    const noResults = document.getElementById('explorerNoResults');
    if (noResults) noResults.style.display = 'none';
}

// Career Guidance Functions
function initCareerGuidance() {
    const streamSelect = document.getElementById('streamSelect');
    const interestSelect = document.getElementById('interestSelect');
    const careerPathForm = document.getElementById('careerPathForm');
    const resetCareerForm = document.getElementById('resetCareerForm');
    
    if (streamSelect) {
        streamSelect.addEventListener('change', function() {
            updateInterestOptions(this.value);
        });
    }
    
    if (careerPathForm) {
        careerPathForm.addEventListener('submit', function(e) {
            e.preventDefault();
            findCareerPaths();
        });
    }
    
    if (resetCareerForm) {
        resetCareerForm.addEventListener('click', function() {
            resetCareerForm();
        });
    }
}

function updateInterestOptions(selectedStream) {
    const interestSelect = document.getElementById('interestSelect');
    
    if (!interestSelect) return;
    
    // Clear existing options
    interestSelect.innerHTML = '<option value="">Choose your interest</option>';
    
    if (selectedStream && careerPathData[selectedStream]) {
        // Enable interest select
        interestSelect.disabled = false;
        
        // Add interest options based on selected stream
        const interests = Object.keys(careerPathData[selectedStream]);
        interests.forEach(interest => {
            const option = document.createElement('option');
            option.value = interest;
            option.textContent = interest;
            interestSelect.appendChild(option);
        });
    } else {
        // Disable interest select if no stream selected
        interestSelect.disabled = true;
    }
}

function findCareerPaths() {
    const streamSelect = document.getElementById('streamSelect');
    const interestSelect = document.getElementById('interestSelect');
    const careerResults = document.getElementById('careerResults');
    const noCareerResults = document.getElementById('noCareerResults');
    const selectedPath = document.getElementById('selectedPath');
    const coursesGrid = document.getElementById('coursesGrid');
    
    const selectedStream = streamSelect.value;
    const selectedInterest = interestSelect.value;
    
    if (!selectedStream || !selectedInterest) {
        alert('Please select both stream and interest');
        return;
    }
    
    // Get courses for selected stream and interest
    const courses = careerPathData[selectedStream]?.[selectedInterest] || [];
    
    if (courses.length === 0) {
        // Show no results message
        if (careerResults) careerResults.style.display = 'none';
        if (noCareerResults) noCareerResults.style.display = 'block';
        return;
    }
    
    // Hide no results message
    if (noCareerResults) noCareerResults.style.display = 'none';
    
    // Update selected path display
    if (selectedPath) {
        selectedPath.textContent = `${selectedStream} → ${selectedInterest}`;
    }
    
    // Display courses
    if (coursesGrid) {
        coursesGrid.innerHTML = courses.map(course => createCourseCard(course)).join('');
    }
    
    // Show results
    if (careerResults) {
        careerResults.style.display = 'block';
        careerResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function createCourseCard(course) {
    return `
        <div class="course-card">
            <div class="course-header">
                <div class="course-icon">
                    <i class="ri-book-line"></i>
                </div>
                <h4 class="course-title">${course.name}</h4>
            </div>
            <p class="course-description">${course.description}</p>
            <div class="course-actions">
                <button class="btn-view-colleges" onclick="viewColleges('${course.name}')">
                    <i class="ri-building-line"></i>
                    View Colleges
                </button>
            </div>
        </div>
    `;
}

function viewColleges(courseName) {
    // This function will be expanded later to connect with the college dataset
    alert(`Viewing colleges for ${courseName}\n\nThis feature will be connected to our college database soon!\n\nYou'll be able to see:\n• Colleges offering this course\n• Admission requirements\n• Fee structure\n• Placement records`);
}

function resetCareerForm() {
    const streamSelect = document.getElementById('streamSelect');
    const interestSelect = document.getElementById('interestSelect');
    const careerResults = document.getElementById('careerResults');
    const noCareerResults = document.getElementById('noCareerResults');
    
    if (streamSelect) streamSelect.value = '';
    if (interestSelect) {
        interestSelect.value = '';
        interestSelect.disabled = true;
    }
    
    if (careerResults) careerResults.style.display = 'none';
    if (noCareerResults) noCareerResults.style.display = 'none';
}

// Testimonials Functions
function initTestimonials() {
    // This function is now for the homepage testimonials (removed)
    // Career testimonials are handled separately
}

// Career Testimonials Functions
function initCareerTestimonials() {
    displayCareerTestimonials();
    initCareerSubmitReviewButton();
}

function displayCareerTestimonials() {
    const careerTestimonialsGrid = document.getElementById('careerTestimonialsGrid');
    
    if (!careerTestimonialsGrid) return;
    
    careerTestimonialsGrid.innerHTML = testimonialsData.map(testimonial => 
        createCareerTestimonialCard(testimonial)
    ).join('');
}

function createCareerTestimonialCard(testimonial) {
    const stars = '★'.repeat(testimonial.rating);
    
    return `
        <div class="career-testimonial-card">
            <div class="career-testimonial-header">
                <div class="career-testimonial-photo">
                    ${testimonial.photo}
                </div>
                <div class="career-testimonial-info">
                    <h4 class="career-testimonial-name">${testimonial.name}</h4>
                    <div class="career-testimonial-rating">
                        ${stars.split('').map(star => `<span class="career-star">${star}</span>`).join('')}
                    </div>
                </div>
            </div>
            <p class="career-testimonial-review">${testimonial.review}</p>
        </div>
    `;
}

function initCareerSubmitReviewButton() {
    const submitBtn = document.getElementById('careerSubmitReviewBtn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            showCareerSubmitReviewForm();
        });
    }
}

function showCareerSubmitReviewForm() {
    // Create modal for review submission
    const modal = document.createElement('div');
    modal.className = 'review-modal';
    modal.innerHTML = `
        <div class="review-modal-content">
            <div class="review-modal-header">
                <h3>Share Your Career Guidance Experience</h3>
                <button class="close-modal">&times;</button>
            </div>
            <form id="careerReviewForm" class="review-form">
                <div class="form-group">
                    <label for="careerReviewName">Your Name</label>
                    <input type="text" id="careerReviewName" required>
                </div>
                <div class="form-group">
                    <label for="careerReviewText">Your Experience</label>
                    <textarea id="careerReviewText" rows="4" required placeholder="Share how CollageBuddy helped you with career guidance..."></textarea>
                </div>
                <div class="form-group">
                    <label for="careerReviewRating">Rating</label>
                    <select id="careerReviewRating" required>
                        <option value="">Select Rating</option>
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Good</option>
                        <option value="2">2 Stars - Fair</option>
                        <option value="1">1 Star - Poor</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelCareerReview">Cancel</button>
                    <button type="submit" class="btn btn-primary">Share Experience</button>
                </div>
            </form>
        </div>
    `;
    
    // Add modal to page
    document.body.appendChild(modal);
    
    // Add modal styles
    addModalStyles();
    
    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Event listeners
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('#cancelCareerReview');
    const form = modal.querySelector('#careerReviewForm');
    
    closeBtn.addEventListener('click', () => closeReviewModal(modal));
    cancelBtn.addEventListener('click', () => closeReviewModal(modal));
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitCareerReview(modal);
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeReviewModal(modal);
        }
    });
}

function submitCareerReview(modal) {
    const name = document.getElementById('careerReviewName').value;
    const review = document.getElementById('careerReviewText').value;
    const rating = document.getElementById('careerReviewRating').value;
    
    if (!name || !review || !rating) {
        alert('Please fill in all fields');
        return;
    }
    
    // Add new testimonial to data
    const newTestimonial = {
        name: name,
        photo: name.split(' ').map(n => n[0]).join('').toUpperCase(),
        review: review,
        rating: parseInt(rating)
    };
    
    testimonialsData.push(newTestimonial);
    
    // Refresh display
    displayCareerTestimonials();
    
    // Close modal
    closeReviewModal(modal);
    
    // Show success message
    showSuccessMessage('Thank you! Your experience has been shared successfully.');
}

function displayTestimonials() {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    
    if (!testimonialsGrid) return;
    
    testimonialsGrid.innerHTML = testimonialsData.map(testimonial => 
        createTestimonialCard(testimonial)
    ).join('');
}

function createTestimonialCard(testimonial) {
    const stars = '★'.repeat(testimonial.rating);
    
    return `
        <div class="testimonial-card">
            <div class="testimonial-photo">
                ${testimonial.photo}
            </div>
            <h4 class="testimonial-name">${testimonial.name}</h4>
            <p class="testimonial-review">"${testimonial.review}"</p>
            <div class="testimonial-rating">
                ${stars.split('').map(star => `<span class="star">${star}</span>`).join('')}
            </div>
        </div>
    `;
}

function createNavigationDots() {
    const dotsContainer = document.getElementById('testimonialsDots');
    
    if (!dotsContainer) return;
    
    const totalTestimonials = testimonialsData.length;
    const dotsHTML = Array.from({ length: totalTestimonials }, (_, index) => 
        `<div class="dot ${index === 0 ? 'active' : ''}" data-index="${index}"></div>`
    ).join('');
    
    dotsContainer.innerHTML = dotsHTML;
    
    // Add click event to dots
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
        });
    });
}

function initTestimonialNavigation() {
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            navigateTestimonials('prev');
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            navigateTestimonials('next');
        });
    }
}

function navigateTestimonials(direction) {
    const currentIndex = getCurrentTestimonialIndex();
    let newIndex;
    
    if (direction === 'prev') {
        newIndex = currentIndex === 0 ? testimonialsData.length - 1 : currentIndex - 1;
    } else {
        newIndex = currentIndex === testimonialsData.length - 1 ? 0 : currentIndex + 1;
    }
    
    showTestimonial(newIndex);
}

function showTestimonial(index) {
    // Update active dot
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    // Show testimonial (for future carousel implementation)
    // For now, all testimonials are visible in grid
    console.log(`Showing testimonial ${index + 1}`);
}

function getCurrentTestimonialIndex() {
    const activeDot = document.querySelector('.testimonial-dots .dot.active');
    return activeDot ? parseInt(activeDot.dataset.index) : 0;
}

function initSubmitReviewButton() {
    const submitBtn = document.getElementById('submitReviewBtn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            showSubmitReviewForm();
        });
    }
}

function showSubmitReviewForm() {
    // Create modal for review submission
    const modal = document.createElement('div');
    modal.className = 'review-modal';
    modal.innerHTML = `
        <div class="review-modal-content">
            <div class="review-modal-header">
                <h3>Submit Your Review</h3>
                <button class="close-modal">&times;</button>
            </div>
            <form id="reviewForm" class="review-form">
                <div class="form-group">
                    <label for="reviewName">Your Name</label>
                    <input type="text" id="reviewName" required>
                </div>
                <div class="form-group">
                    <label for="reviewText">Your Review</label>
                    <textarea id="reviewText" rows="4" required placeholder="Share your experience with CollageBuddy..."></textarea>
                </div>
                <div class="form-group">
                    <label for="reviewRating">Rating</label>
                    <select id="reviewRating" required>
                        <option value="">Select Rating</option>
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Good</option>
                        <option value="2">2 Stars - Fair</option>
                        <option value="1">1 Star - Poor</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" id="cancelReview">Cancel</button>
                    <button type="submit" class="btn btn-primary">Submit Review</button>
                </div>
            </form>
        </div>
    `;
    
    // Add modal to page
    document.body.appendChild(modal);
    
    // Add modal styles
    addModalStyles();
    
    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    
    // Event listeners
    const closeBtn = modal.querySelector('.close-modal');
    const cancelBtn = modal.querySelector('#cancelReview');
    const form = modal.querySelector('#reviewForm');
    
    closeBtn.addEventListener('click', () => closeReviewModal(modal));
    cancelBtn.addEventListener('click', () => closeReviewModal(modal));
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitReview(modal);
    });
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeReviewModal(modal);
        }
    });
}

function closeReviewModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        document.body.removeChild(modal);
    }, 300);
}

function submitReview(modal) {
    const name = document.getElementById('reviewName').value;
    const review = document.getElementById('reviewText').value;
    const rating = document.getElementById('reviewRating').value;
    
    if (!name || !review || !rating) {
        alert('Please fill in all fields');
        return;
    }
    
    // Add new testimonial to data
    const newTestimonial = {
        name: name,
        photo: name.split(' ').map(n => n[0]).join('').toUpperCase(),
        review: review,
        rating: parseInt(rating)
    };
    
    testimonialsData.push(newTestimonial);
    
    // Refresh display
    displayTestimonials();
    createNavigationDots();
    
    // Close modal
    closeReviewModal(modal);
    
    // Show success message
    showSuccessMessage('Thank you! Your review has been submitted successfully.');
}

function addModalStyles() {
    if (document.getElementById('reviewModalStyles')) return;
    
    const style = document.createElement('style');
    style.id = 'reviewModalStyles';
    style.textContent = `
        .review-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .review-modal.show {
            opacity: 1;
        }
        
        .review-modal-content {
            background: white;
            padding: 2rem;
            border-radius: 20px;
            max-width: 500px;
            width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }
        
        .review-modal.show .review-modal-content {
            transform: scale(1);
        }
        
        .review-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #f0f0f0;
        }
        
        .review-modal-header h3 {
            margin: 0;
            color: #2c3e50;
        }
        
        .close-modal {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #999;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.3s ease;
        }
        
        .close-modal:hover {
            background: #f0f0f0;
            color: #333;
        }
        
        .review-form .form-group {
            margin-bottom: 1.5rem;
        }
        
        .review-form label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: #333;
        }
        
        .review-form input,
        .review-form textarea,
        .review-form select {
            width: 100%;
            padding: 12px;
            border: 2px solid #e1e5e9;
            border-radius: 10px;
            font-size: 1rem;
            transition: border-color 0.3s ease;
        }
        
        .review-form input:focus,
        .review-form textarea:focus,
        .review-form select:focus {
            outline: none;
            border-color: #667eea;
        }
        
        .review-form .form-actions {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            margin-top: 2rem;
        }
        
        @media (max-width: 768px) {
            .review-modal-content {
                padding: 1.5rem;
                margin: 1rem;
            }
            
            .review-form .form-actions {
                flex-direction: column;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// About Page Functions
function initAboutPage() {
    initFeaturesTabs();
    initCharts();
    initAnimations();
}

function initFeaturesTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and target panel
            button.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
}

function initCharts() {
    // Market Growth Chart
    const marketChartCtx = document.getElementById('marketChart');
    if (marketChartCtx) {
        new Chart(marketChartCtx, {
            type: 'line',
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
                datasets: [{
                    label: 'EdTech Market Growth ($B)',
                    data: [4.5, 6.2, 8.1, 9.8, 11.5, 13.2],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    }
                }
            }
        });
    }
    
    // Fund Allocation Chart
    const allocationChartCtx = document.getElementById('allocationChart');
    if (allocationChartCtx) {
        new Chart(allocationChartCtx, {
            type: 'doughnut',
            data: {
                labels: ['Development', 'Marketing', 'Operations'],
                datasets: [{
                    data: [50, 30, 20],
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                cutout: '60%'
            }
        });
    }
}

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Animate stats on scroll
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const numericValue = parseInt(finalValue.replace(/\D/g, ''));
        const suffix = finalValue.replace(/\d/g, '');
        
        let currentValue = 0;
        const increment = numericValue / 50;
        
        const updateStat = () => {
            if (currentValue < numericValue) {
                currentValue += increment;
                stat.textContent = Math.floor(currentValue) + suffix;
                requestAnimationFrame(updateStat);
            } else {
                stat.textContent = finalValue;
            }
        };
        
        // Start animation when stat comes into view
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateStat();
                    statObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statObserver.observe(stat);
    });
}

// College Finder Functions (Legacy)
function initCollegeFinder() {
    // Initial display of all colleges
    displayColleges(colleges);
    
    // Add event listeners to filters
    const cityFilter = document.getElementById('cityFilter');
    const budgetFilter = document.getElementById('budgetFilter');
    const placementFilter = document.getElementById('placementFilter');
    const governmentCheck = document.getElementById('governmentCheck');
    const privateCheck = document.getElementById('privateCheck');
    const topRankedCheck = document.getElementById('topRankedCheck');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const resetFiltersBtn = document.getElementById('resetFilters');
    
    if (cityFilter) cityFilter.addEventListener('change', filterColleges);
    if (budgetFilter) budgetFilter.addEventListener('change', filterColleges);
    if (placementFilter) placementFilter.addEventListener('change', filterColleges);
    if (governmentCheck) governmentCheck.addEventListener('change', filterColleges);
    if (privateCheck) privateCheck.addEventListener('change', filterColleges);
    if (topRankedCheck) topRankedCheck.addEventListener('change', filterColleges);
    if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);
}

function filterColleges() {
    const cityFilter = document.getElementById('cityFilter');
    const budgetFilter = document.getElementById('budgetFilter');
    const placementFilter = document.getElementById('placementFilter');
    const governmentCheck = document.getElementById('governmentCheck');
    const privateCheck = document.getElementById('privateCheck');
    const topRankedCheck = document.getElementById('topRankedCheck');
    
    const selectedCity = cityFilter ? cityFilter.value : '';
    const selectedBudget = budgetFilter ? budgetFilter.value : '';
    const selectedPlacement = placementFilter ? placementFilter.value : '';
    const isGovernmentChecked = governmentCheck ? governmentCheck.checked : false;
    const isPrivateChecked = privateCheck ? privateCheck.checked : false;
    const isTopRankedChecked = topRankedCheck ? topRankedCheck.checked : false;
    
    let filteredColleges = colleges.filter(college => {
        // City filter
        if (selectedCity && college.city !== selectedCity) return false;
        
        // Budget filter
        if (selectedBudget && college.budget !== selectedBudget) return false;
        
        // Placement filter
        if (selectedPlacement && college.placement !== selectedPlacement) return false;
        
        // Type filters
        let typeMatches = false;
        if (isGovernmentChecked && college.type === 'Government') typeMatches = true;
        if (isPrivateChecked && college.type === 'Private') typeMatches = true;
        if (isTopRankedChecked && college.isTopRanked) typeMatches = true;
        
        // If no type filters are selected, show all
        if (!isGovernmentChecked && !isPrivateChecked && !isTopRankedChecked) {
            typeMatches = true;
        }
        
        return typeMatches;
    });
    
    displayColleges(filteredColleges);
    updateResultsCount(filteredColleges.length);
}

function displayColleges(collegesToShow) {
    const collegesGrid = document.getElementById('collegesGrid');
    const noResults = document.getElementById('noResults');
    
    if (!collegesGrid) return;
    
    if (collegesToShow.length === 0) {
        collegesGrid.style.display = 'none';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    collegesGrid.style.display = 'grid';
    if (noResults) noResults.style.display = 'none';
    
    collegesGrid.innerHTML = collegesToShow.map(college => createCollegeCard(college)).join('');
}

function createCollegeCard(college) {
    const typeClass = college.type.toLowerCase().replace(' ', '-');
    const isTopRanked = college.isTopRanked;
    
    return `
        <div class="college-card">
            <div class="college-header">
                <h3 class="college-name">${college.name}</h3>
                <span class="college-type ${typeClass}">${college.type}</span>
            </div>
            <div class="college-details">
                <div class="college-detail">
                    <span class="college-detail-icon">📍</span>
                    <span>${college.city}</span>
                </div>
                <div class="college-detail">
                    <span class="college-detail-icon">💰</span>
                    <span>${college.budget}</span>
                </div>
                ${isTopRanked ? `
                <div class="college-detail">
                    <span class="college-detail-icon">🏆</span>
                    <span>Top Ranked Institution</span>
                </div>
                ` : ''}
            </div>
            <div class="placement-rating">
                <span class="rating-stars">${college.placement.split(' ')[0]}</span>
                <span class="rating-text">${college.placement.split(' ').slice(1).join(' ')}</span>
            </div>
        </div>
    `;
}

function updateResultsCount(count) {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        if (count === colleges.length) {
            resultsCount.textContent = 'Showing all colleges';
        } else {
            resultsCount.textContent = `Showing ${count} of ${colleges.length} colleges`;
        }
    }
}

function clearFilters() {
    const cityFilter = document.getElementById('cityFilter');
    const budgetFilter = document.getElementById('budgetFilter');
    const placementFilter = document.getElementById('placementFilter');
    const governmentCheck = document.getElementById('governmentCheck');
    const privateCheck = document.getElementById('privateCheck');
    const topRankedCheck = document.getElementById('topRankedCheck');
    
    if (cityFilter) cityFilter.value = '';
    if (budgetFilter) budgetFilter.value = '';
    if (placementFilter) placementFilter.value = '';
    if (governmentCheck) governmentCheck.checked = false;
    if (privateCheck) privateCheck.checked = false;
    if (topRankedCheck) topRankedCheck.checked = false;
    
    displayColleges(colleges);
    updateResultsCount(colleges.length);
}

function resetFilters() {
    clearFilters();
    const noResults = document.getElementById('noResults');
    if (noResults) noResults.style.display = 'none';
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add CSS for success alert
const style = document.createElement('style');
style.textContent = `
    .success-alert {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    
    .alert-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .alert-icon {
        font-size: 1.2rem;
    }
    
    .alert-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        line-height: 1;
    }
    
    .alert-close:hover {
        opacity: 0.8;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .typing-indicator-message .message-content {
        background: transparent;
        box-shadow: none;
        padding: 0;
    }
`;
document.head.appendChild(style); 