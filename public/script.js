document.addEventListener('DOMContentLoaded', () => {
    // Placeholder for talks data - in a real scenario, this might be fetched or defined in a separate JS file.
    // The build script will embed this data directly into the index.html or make it available globally.
    const talks = [
        {
            "id": "talk1",
            "time": "10:00 AM - 11:00 AM",
            "title": "Introduction to Modern JavaScript",
            "speakers": ["Alice Johnson"],
            "category": ["Frontend", "JavaScript"],
            "duration": "1 hour",
            "description": "A deep dive into ES2023 features and best practices for writing clean, efficient JavaScript. This talk will cover new syntax, asynchronous programming patterns, and performance tips for modern web development. Attendees will learn how to leverage the latest JavaScript capabilities to build robust and maintainable applications."
        },
        {
            "id": "talk2",
            "time": "11:10 AM - 12:10 PM",
            "title": "Building Scalable Microservices with Node.js",
            "speakers": ["Bob Smith", "Charlie Brown"],
            "category": ["Backend", "Node.js", "Microservices"],
            "duration": "1 hour",
            "description": "Explore patterns and tools for developing and deploying robust microservices using Node.js. We will discuss service decomposition, inter-service communication, data consistency, and how to monitor and manage a microservice architecture effectively. Real-world examples and best practices will be shared."
        },
        {
            "id": "talk3",
            "time": "12:20 PM - 01:20 PM",
            "title": "CSS Grid and Flexbox in Practice",
            "speakers": ["Diana Prince"],
            "category": ["Frontend", "CSS"],
            "duration": "1 hour",
            "description": "Master the art of responsive web design with practical examples of CSS Grid and Flexbox layouts. This session will demystify complex layout challenges, showing how to create adaptive and visually appealing interfaces for various screen sizes. Bring your laptop for some hands-on coding!"
        },
        {
            "id": "lunch",
            "time": "01:20 PM - 02:20 PM",
            "title": "Lunch Break",
            "speakers": [],
            "category": [],
            "duration": "1 hour",
            "description": "Enjoy a delicious lunch and network with fellow attendees!"
        },
        {
            "id": "talk4",
            "time": "02:30 PM - 03:30 PM",
            "title": "Database Optimization for Web Applications",
            "speakers": ["Eve Williams"],
            "category": ["Backend", "Database"],
            "duration": "1 hour",
            "description": "Learn techniques to optimize database queries and schema for high-performance web applications. We'll cover indexing strategies, query tuning, connection pooling, and general best practices to ensure your data layer doesn't become a bottleneck. Applicable to SQL and NoSQL databases."
        },
        {
            "id": "talk5",
            "time": "03:40 PM - 04:40 PM",
            "title": "Understanding Web Security Fundamentals",
            "speakers": ["Frank White"],
            "category": ["Security", "Web Development"],
            "duration": "1 hour",
            "description": "An essential guide to common web vulnerabilities and how to protect your applications. Topics include XSS, CSRF, SQL Injection, authentication best practices, and secure API design. Understanding these fundamentals is crucial for any developer."
        },
        {
            "id": "talk6",
            "time": "04:50 PM - 05:50 PM",
            "title": "State Management in Modern Frontend Frameworks",
            "speakers": ["Grace Hopper"],
            "category": ["Frontend", "React", "Vue"],
            "duration": "1 hour",
            "description": "Compare and contrast different state management patterns and libraries across popular frontend frameworks like React and Vue. We'll discuss Redux, Zustand, Vuex, Pinia, and the Context API, helping you choose the right solution for your project's needs."
        }
    ];

    const scheduleContainer = document.getElementById('schedule');
    const categoryFilterInput = document.getElementById('categoryFilter');

    function renderTalks(filteredTalks) {
        scheduleContainer.innerHTML = ''; // Clear existing talks
        filteredTalks.forEach(talk => {
            const talkCard = document.createElement('div');
            talkCard.classList.add('talk-card');
            if (talk.id === 'lunch') {
                talkCard.classList.add('lunch');
            }

            let speakersHtml = talk.speakers.length > 0 ? `<p class="speakers">Speaker(s): ${talk.speakers.join(', ')}</p>` : '';
            let categoryHtml = talk.category.length > 0 ? `<p class="category">Category: ${talk.category.join(', ')}</p>` : '';
            let descriptionHtml = '';
            let toggleButtonHtml = '';

            if (talk.description) {
                descriptionHtml = `<div class="description" id="description-${talk.id}">${talk.description}</div>`;
                toggleButtonHtml = `<button class="toggle-description" data-target="description-${talk.id}">Read More</button>`;
            }


            talkCard.innerHTML = `
                <h2>${talk.title}</h2>
                <p class="time">${talk.time}</p>
                ${speakersHtml}
                ${categoryHtml}
                ${descriptionHtml}
                ${toggleButtonHtml}
            `;
            scheduleContainer.appendChild(talkCard);
        });

        // Add event listeners for toggle buttons
        document.querySelectorAll('.toggle-description').forEach(button => {
            button.addEventListener('click', (event) => {
                const targetId = event.target.dataset.target;
                const descriptionDiv = document.getElementById(targetId);
                if (descriptionDiv) {
                    descriptionDiv.classList.toggle('show');
                    event.target.textContent = descriptionDiv.classList.contains('show') ? 'Read Less' : 'Read More';
                }
            });
        });
    }

    // Initial render of all talks
    renderTalks(talks);

    // Filter functionality
    categoryFilterInput.addEventListener('keyup', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filtered = talks.filter(talk => {
            if (talk.id === 'lunch') return true; // Always show lunch
            return talk.category.some(cat => cat.toLowerCase().includes(searchTerm));
        });
        renderTalks(filtered);
    });
});
