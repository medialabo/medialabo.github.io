
/**
 * Search functionality for the website
 */

// Search data - contains all searchable content on the website
const searchData = [
  {
    title: "Home",
    url: "index.html",
    content: "medilab medical healthcare services doctors departments cardiology neurology pediatrics emergency care",
    type: "page"
  },
  {
    title: "About Us",
    url: "about.html",
    content: "about medilab medical institution healthcare professionals team experienced doctors technology patient care",
    type: "page"
  },
  {
    title: "Services",
    url: "services.html",
    content: "medical services cardiology pharmacy emergency laboratory rehabilitation consultation healthcare",
    type: "page"
  },
  {
    title: "Departments",
    url: "departments.html",
    content: "departments cardiology neurology hepatology pediatrics eye care medical specialties",
    type: "page"
  },
  {
    title: "Doctors",
    url: "doctors.html",
    content: "doctors medical team walter white sarah johnson william anderson amanda jepson specialists",
    type: "page"
  },
  {
    title: "Gallery",
    url: "gallery.html",
    content: "gallery photos medical facility equipment operating room consultation laboratory patient room",
    type: "page"
  },
  {
    title: "Contact",
    url: "contact.html",
    content: "contact information address phone email location new york adam street",
    type: "page"
  },
  {
    title: "Appointment",
    url: "appointment.html",
    content: "appointment booking schedule doctor visit medical consultation",
    type: "page"
  },
  {
    title: "Dr. Walter White",
    url: "doctors.html",
    content: "walter white chief medical officer internal medicine hospital administration",
    type: "doctor"
  },
  {
    title: "Dr. Sarah Johnson",
    url: "doctors.html",
    content: "sarah johnson anesthesiologist pain management perioperative care",
    type: "doctor"
  },
  {
    title: "Dr. William Anderson",
    url: "doctors.html",
    content: "william anderson cardiologist interventional cardiology heart disease prevention",
    type: "doctor"
  },
  {
    title: "Dr. Amanda Jepson",
    url: "doctors.html",
    content: "amanda jepson neurosurgeon brain surgery spine surgery",
    type: "doctor"
  },
  {
    title: "Cardiology Department",
    url: "departments.html",
    content: "cardiology heart care diagnostic treatment preventive cardiac rehabilitation",
    type: "department"
  },
  {
    title: "Neurology Department",
    url: "departments.html",
    content: "neurology brain spinal cord nervous system stroke epilepsy multiple sclerosis parkinson",
    type: "department"
  },
  {
    title: "Hepatology Department",
    url: "departments.html",
    content: "hepatology liver disease hepatitis cirrhosis fatty liver cancer",
    type: "department"
  },
  {
    title: "Pediatrics Department",
    url: "departments.html",
    content: "pediatrics children healthcare infants adolescents preventive care",
    type: "department"
  },
  {
    title: "Eye Care Department",
    url: "departments.html",
    content: "eye care ophthalmology vision eye exams surgery eye diseases",
    type: "department"
  }
];

// Perform search function
function performSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchTerm = searchInput.value.trim().toLowerCase();

  if (searchTerm === '') {
    alert('Please enter a search term');
    return;
  }

  // Filter search results
  const results = searchData.filter(item => {
    return item.title.toLowerCase().includes(searchTerm) ||
           item.content.toLowerCase().includes(searchTerm);
  });

  // Display results
  if (results.length > 0) {
    displaySearchResults(results, searchTerm);
  } else {
    alert('No results found for "' + searchTerm + '"');
  }
}

// Display search results
function displaySearchResults(results, searchTerm) {
  // Create a new window/tab for results
  const resultsWindow = window.open('', '_blank');
  const resultsHTML = generateResultsHTML(results, searchTerm);
  
  resultsWindow.document.write(resultsHTML);
  resultsWindow.document.close();
}

// Generate HTML for search results
function generateResultsHTML(results, searchTerm) {
  let resultsHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta content="width=device-width, initial-scale=1.0" name="viewport">
      <title>Search Results - Medilab</title>
      <link href="assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet">
      <link href="assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet">
      <link href="assets/css/main.css" rel="stylesheet">
    </head>
    <body>
      <div class="container mt-5">
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <h2 class="mb-4">Search Results for "${searchTerm}"</h2>
            <p class="text-muted mb-4">Found ${results.length} result(s)</p>
  `;

  results.forEach(result => {
    resultsHTML += `
      <div class="card mb-3">
        <div class="card-body">
          <h5 class="card-title">
            <a href="${result.url}" class="text-decoration-none">
              ${result.title}
            </a>
          </h5>
          <span class="badge bg-primary mb-2">${result.type}</span>
          <p class="card-text">${getExcerpt(result.content, searchTerm)}</p>
          <a href="${result.url}" class="btn btn-outline-primary btn-sm">Visit Page</a>
        </div>
      </div>
    `;
  });

  resultsHTML += `
            <div class="mt-4">
              <a href="javascript:window.close()" class="btn btn-secondary">Close Results</a>
              <a href="index.html" class="btn btn-primary">Back to Home</a>
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  return resultsHTML;
}

// Get excerpt from content with highlighted search term
function getExcerpt(content, searchTerm) {
  const words = content.split(' ');
  const searchIndex = words.findIndex(word => 
    word.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  let start = Math.max(0, searchIndex - 10);
  let end = Math.min(words.length, searchIndex + 10);
  
  let excerpt = words.slice(start, end).join(' ');
  
  // Highlight search term
  const regex = new RegExp(`(${searchTerm})`, 'gi');
  excerpt = excerpt.replace(regex, '<mark>$1</mark>');
  
  return excerpt + (end < words.length ? '...' : '');
}

// Add event listener for Enter key on search input
document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        performSearch();
      }
    });
  }
});
