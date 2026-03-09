// Sample job data
const sampleJobs = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "Google",
        location: "Mountain View, CA",
        type: "full-time",
        salary: "$150,000 - $200,000",
        description: "Join Google's frontend team to build innovative web applications used by billions of users worldwide.",
        keywords: ["JavaScript", "React", "TypeScript", "CSS", "Web Performance"],
        posted: "2024-01-15",
        salaryMin: 150000,
        salaryMax: 200000,
        logo: "https://cdn.cdnlogo.com/logos/g/36/google-icon.svg"
    },
    {
        id: 2,
        title: "Cloud Solutions Architect",
        company: "Amazon",
        location: "Seattle, WA",
        type: "full-time",
        salary: "$140,000 - $180,000",
        description: "Design and implement scalable cloud solutions on AWS for enterprise clients. Work with cutting-edge cloud technologies.",
        keywords: ["AWS", "Cloud Architecture", "DevOps", "Kubernetes", "Terraform"],
        posted: "2024-01-14",
        salaryMin: 140000,
        salaryMax: 180000,
        logo: "https://cdn.cdnlogo.com/logos/a/17/amazon.svg"
    },
    {
        id: 3,
        title: "Product Manager",
        company: "Microsoft",
        location: "Redmond, WA",
        type: "full-time",
        salary: "$130,000 - $170,000",
        description: "Lead product strategy and development for Microsoft's flagship software products. Work with world-class engineering teams.",
        keywords: ["Product Management", "Strategy", "Agile", "Leadership", "Analytics"],
        posted: "2024-01-13",
        salaryMin: 130000,
        salaryMax: 170000,
        logo: "https://cdn.cdnlogo.com/logos/m/60/microsoft.svg"
    },
    {
        id: 4,
        title: "iOS Developer",
        company: "Apple",
        location: "Cupertino, CA",
        type: "full-time",
        salary: "$120,000 - $160,000",
        description: "Develop native iOS applications for iPhone and iPad. Work on innovative features that reach millions of users.",
        keywords: ["iOS", "Swift", "Objective-C", "Xcode", "Mobile Development"],
        posted: "2024-01-12",
        salaryMin: 120000,
        salaryMax: 160000,
        logo: "https://cdn.cdnlogo.com/logos/a/38/apple-5.svg"
    },
    {
        id: 5,
        title: "Data Scientist",
        company: "Meta (Facebook)",
        location: "Menlo Park, CA",
        type: "full-time",
        salary: "$160,000 - $220,000",
        description: "Apply machine learning and AI to solve complex problems at scale. Work on cutting-edge research and production systems.",
        keywords: ["Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch"],
        posted: "2024-01-11",
        salaryMin: 160000,
        salaryMax: 220000,
        logo: "https://cdn.cdnlogo.com/logos/m/34/meta-facebook.svg"
    },
    {
        id: 6,
        title: "Software Engineer",
        company: "Netflix",
        location: "Los Gatos, CA",
        type: "remote",
        salary: "$140,000 - $190,000",
        description: "Build and scale the streaming platform that entertains millions worldwide. Work on high-performance distributed systems.",
        keywords: ["Java", "Python", "Microservices", "AWS", "Video Streaming"],
        posted: "2024-01-10",
        salaryMin: 140000,
        salaryMax: 190000,
        logo: "https://cdn.cdnlogo.com/logos/n/14/netflix.svg"
    },
    {
        id: 7,
        title: "Security Engineer",
        company: "Tesla",
        location: "Palo Alto, CA",
        type: "full-time",
        salary: "$130,000 - $180,000",
        description: "Design and implement security solutions for Tesla's automotive and energy products. Work on cutting-edge security challenges.",
        keywords: ["Cybersecurity", "Penetration Testing", "Security Architecture", "Automotive", "IoT"],
        posted: "2024-01-09",
        salaryMin: 130000,
        salaryMax: 180000,
        logo: "https://cdn.cdnlogo.com/logos/t/87/tesla-motors.svg"
    },
    {
        id: 8,
        title: "Full Stack Developer",
        company: "Spotify",
        location: "New York, NY",
        type: "remote",
        salary: "$120,000 - $160,000",
        description: "Build features for the world's most popular music streaming platform. Work with modern tech stack and agile teams.",
        keywords: ["JavaScript", "Node.js", "React", "GraphQL", "Music Tech"],
        posted: "2024-01-08",
        salaryMin: 120000,
        salaryMax: 160000,
        logo: "https://cdn.cdnlogo.com/logos/s/33/spotify.svg"
    }
];

// Global variables
let currentJobs = [...sampleJobs];
let filteredJobs = [...sampleJobs];

// DOM elements
const jobSearchForm = document.getElementById('jobSearchForm');
const clearBtn = document.getElementById('clearBtn');
const jobResults = document.getElementById('jobResults');
const resultCount = document.getElementById('resultCount');
const loadingSpinner = document.getElementById('loadingSpinner');
const sortBy = document.getElementById('sortBy');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    displayJobs(currentJobs);
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    jobSearchForm.addEventListener('submit', handleSearch);
    clearBtn.addEventListener('click', clearFilters);
    sortBy.addEventListener('change', handleSort);
    
    // Add real-time search functionality
    const searchInputs = jobSearchForm.querySelectorAll('input, select');
    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(handleSearch, 300));
    });
}

// Handle search form submission
function handleSearch(e) {
    e.preventDefault();
    
    showLoading();
    
    // Simulate API call delay
    setTimeout(() => {
        const formData = new FormData(jobSearchForm);
        const searchCriteria = {
            jobTitle: formData.get('jobTitle').toLowerCase().trim(),
            location: formData.get('location').toLowerCase().trim(),
            jobType: formData.get('jobType'),
            salaryRange: formData.get('salaryRange'),
            keywords: formData.get('keywords').toLowerCase().trim()
        };
        
        filteredJobs = filterJobs(currentJobs, searchCriteria);
        displayJobs(filteredJobs);
        hideLoading();
    }, 500);
}

// Filter jobs based on search criteria
function filterJobs(jobs, criteria) {
    return jobs.filter(job => {
        // Job title filter
        if (criteria.jobTitle && !job.title.toLowerCase().includes(criteria.jobTitle)) {
            return false;
        }
        
        // Location filter
        if (criteria.location && !job.location.toLowerCase().includes(criteria.location)) {
            return false;
        }
        
        // Job type filter
        if (criteria.jobType && job.type !== criteria.jobType) {
            return false;
        }
        
        // Salary range filter
        if (criteria.salaryRange) {
            const [min, max] = parseSalaryRange(criteria.salaryRange);
            if (max === '+') {
                if (job.salaryMin < min) return false;
            } else {
                if (job.salaryMin < min || job.salaryMax > max) return false;
            }
        }
        
        // Keywords filter
        if (criteria.keywords) {
            const keywordList = criteria.keywords.split(',').map(k => k.trim());
            const hasKeyword = keywordList.some(keyword => 
                job.keywords.some(jobKeyword => 
                    jobKeyword.toLowerCase().includes(keyword)
                ) ||
                job.title.toLowerCase().includes(keyword) ||
                job.description.toLowerCase().includes(keyword)
            );
            if (!hasKeyword) return false;
        }
        
        return true;
    });
}

// Parse salary range string
function parseSalaryRange(range) {
    if (range === '150000+') return [150000, '+'];
    const [min, max] = range.split('-').map(Number);
    return [min, max];
}

// Handle sorting
function handleSort() {
    const sortValue = sortBy.value;
    let sortedJobs = [...filteredJobs];
    
    switch (sortValue) {
        case 'date':
            sortedJobs.sort((a, b) => new Date(b.posted) - new Date(a.posted));
            break;
        case 'salary':
            sortedJobs.sort((a, b) => b.salaryMin - a.salaryMin);
            break;
        case 'relevance':
        default:
            // Keep original order for relevance
            break;
    }
    
    displayJobs(sortedJobs);
}

// Display jobs in the results section
function displayJobs(jobs) {
    resultCount.textContent = jobs.length;
    
    if (jobs.length === 0) {
        jobResults.innerHTML = `
            <div class="no-results">
                <p>No jobs found. Try adjusting your search criteria.</p>
            </div>
        `;
        return;
    }
    
    const jobsHTML = jobs.map(job => createJobCard(job)).join('');
    jobResults.innerHTML = jobsHTML;
    
    // Add click handlers to job cards
    document.querySelectorAll('.job-card').forEach(card => {
        card.addEventListener('click', function() {
            const jobId = this.dataset.jobId;
            handleJobClick(jobId);
        });
    });
}

// Create job card HTML
function createJobCard(job) {
    const postedDate = new Date(job.posted).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
    
    const keywordsHTML = job.keywords.map(keyword => 
        `<span class="keyword">${keyword}</span>`
    ).join('');
    
    return `
        <div class="job-card" data-job-id="${job.id}">
            <div class="job-header">
                <div class="company-info">
                    <img src="${job.logo}" alt="${job.company}" class="company-logo">
                    <div>
                        <h3 class="job-title">${job.title}</h3>
                        <div class="company-name">${job.company}</div>
                        <div class="job-location">
                            📍 ${job.location}
                        </div>
                    </div>
                </div>
                <div class="job-type">${formatJobType(job.type)}</div>
            </div>
            <div class="job-description">${job.description}</div>
            <div class="keywords">${keywordsHTML}</div>
            <div class="job-meta">
                <div class="salary">${job.salary}</div>
                <div class="posted-date">Posted ${postedDate}</div>
            </div>
        </div>
    `;
}

// Format job type for display
function formatJobType(type) {
    return type.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Handle job card click
function handleJobClick(jobId) {
    const job = currentJobs.find(j => j.id === parseInt(jobId));
    if (job) {
        console.log('Job clicked:', job);
        // Here you could open a modal, navigate to a detail page, etc.
        alert(`You clicked on: ${job.title} at ${job.company}\n\nThis would typically open a job details page or modal.`);
    }
}

// Clear all filters
function clearFilters() {
    jobSearchForm.reset();
    filteredJobs = [...currentJobs];
    displayJobs(filteredJobs);
    sortBy.value = 'relevance';
}

// Show loading spinner
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    jobResults.style.opacity = '0.5';
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.classList.add('hidden');
    jobResults.style.opacity = '1';
}

// Debounce function for search inputs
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

// Utility function to format salary
function formatSalary(min, max) {
    if (max === '+') {
        return `$${min.toLocaleString()}+`;
    }
    return `$${min.toLocaleString()} - $${max.toLocaleString()}`;
}