
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}

document.addEventListener('DOMContentLoaded', () => {
            const navMenu = document.querySelector('.nav-menu');
            const hamburger = document.querySelector('.hamburger');
            const navLinks = document.querySelectorAll('.nav-menu a');
            const sections = document.querySelectorAll('section');

            // Toggle mobile navigation
            hamburger.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Close mobile nav and smooth scroll when a link is clicked
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    navMenu.classList.remove('active');

                    const targetId = link.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    const headerOffset = document.querySelector('.header').offsetHeight;
                    const elementPosition = targetSection.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });

                    navLinks.forEach(navLink => navLink.classList.remove('active'));
                    link.classList.add('active');
                });
            });

            // Set active link on scroll
            const observerOptions = {
                root: null,
                rootMargin: `-${document.querySelector('.header').offsetHeight}px 0px -50% 0px`,
                threshold: 0.3
            };

            const sectionObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${entry.target.id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                sectionObserver.observe(section);
            });


            // Appointment Form Submission
            const appointmentForm = document.getElementById('appointmentForm');
            appointmentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(appointmentForm);
                const data = Object.fromEntries(formData.entries());

                console.log('Appointment Form Data:', data);
                alert('Appointment Request Submitted!\nWe will contact you shortly.\n\n(Check console for form data)');
                appointmentForm.reset();
            });

            // Simple Data Demo - Fetch from localhost backend
            const dataDisplayDiv = document.getElementById('data-content');
            const apiUrl = 'http://localhost:5001/api/data';

            async function fetchDataDemo() {
                dataDisplayDiv.innerHTML = '<p>Attempting to fetch data from backend...</p>';
                try {
                    const response = await fetch(apiUrl);
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }
                    const data = await response.json();
                    dataDisplayDiv.innerHTML = `
                        <h4>Successfully fetched data:</h4>
                        <pre>${JSON.stringify(data, null, 2)}</pre>
                        <p>This data would typically come from a database via an API endpoint.</p>
                    `;
                } catch (error) {
                    console.error('Failed to fetch data from backend:', error);
                    dataDisplayDiv.innerHTML = `
                        <h4>Could not connect to backend.</h4>
                        <p>Error: ${error.message}.</p>
                        <p>The backend server might not be running at <code>${apiUrl}</code> or is unreachable.</p>
                        <p>Displaying sample data structure instead:</p>
                        <pre>
{
  "message": "This is sample data.",
  "source": "SmartCare Hospital Backend",
  "timestamp": "${new Date().toISOString()}",
  "services_count": 6,
  "doctors_on_call": 4
}
                        </pre>
                    `;
                }
            }
            fetchDataDemo();

            /*
            Basic Backend Database Schema Example:

            // Doctors Table
            CREATE TABLE Doctors (
                DoctorID INT PRIMARY KEY AUTO_INCREMENT,
                FirstName VARCHAR(50) NOT NULL,
                LastName VARCHAR(50) NOT NULL,
                Specialization VARCHAR(100) NOT NULL,
                ExperienceYears INT,
                ConsultationTimings VARCHAR(255),
                Email VARCHAR(100) UNIQUE,
                Phone VARCHAR(20)
            );

            // Services Table
            CREATE TABLE Services (
                ServiceID INT PRIMARY KEY AUTO_INCREMENT,
                Name VARCHAR(100) NOT NULL,
                Description TEXT,
                IconName VARCHAR(50) -- e.g., 'icon-heart'
            );

            // Appointments Table
            CREATE TABLE Appointments (
                AppointmentID INT PRIMARY KEY AUTO_INCREMENT,
                PatientName VARCHAR(100) NOT NULL,
                PatientEmail VARCHAR(100) NOT NULL,
                PatientPhone VARCHAR(20),
                PreferredDate DATE NOT NULL,
                PreferredTime TIME,
                DoctorID INT,
                Message TEXT,
                Status ENUM('Pending', 'Confirmed', 'Cancelled') DEFAULT 'Pending',
                CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (DoctorID) REFERENCES Doctors(DoctorID)
            );

            // Testimonials Table
            CREATE TABLE Testimonials (
                TestimonialID INT PRIMARY KEY AUTO_INCREMENT,
                PatientName VARCHAR(100) NOT NULL,
                Content TEXT NOT NULL,
                Rating INT CHECK (Rating >= 1 AND Rating <= 5),
                Approved BOOLEAN DEFAULT FALSE,
                CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            // Facilities Table (Simple list of offerings)
            CREATE TABLE Facilities (
                FacilityID INT PRIMARY KEY AUTO_INCREMENT,
                Name VARCHAR(100) NOT NULL,
                Description TEXT,
                IconName VARCHAR(50) -- e.g., 'icon-wifi'
            );

            // Admin Users Table (for Admin Dashboard authentication)
            CREATE TABLE AdminUsers (
                AdminID INT PRIMARY KEY AUTO_INCREMENT,
                Username VARCHAR(50) UNIQUE NOT NULL,
                PasswordHash VARCHAR(255) NOT NULL, -- Hashed password
                Email VARCHAR(100) UNIQUE NOT NULL,
                Role ENUM('Admin', 'Editor') DEFAULT 'Editor',
                CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
            );
            */
        });