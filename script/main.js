document.addEventListener('DOMContentLoaded', function() {
    const locations = document.querySelectorAll('.location');
    const contentDisplay = document.getElementById('content-display');
    
    const locationData = {

        lviv: {
            title: "Lviv — Traditional Folk Music",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/HHdfoIwu4vI" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                <div class="media-item">
                    <iframe width="100%" height="200" src="https://www.youtube.com/embed/DaMk5OZdx3M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                <div class="video-caption">Folk music</div>
            </div>
        </div>
            `,
            description: `
        <p>In Lviv and Western Ukraine, folk musicians play instruments like trembita (wooden alpine horn), tsymbaly (hammered dulcimer), and violin. Their songs reflect the Carpathian spirit and local traditions passed down for centuries.</p>
        `,
        },
        
        poltava: {
            title: "Poltava — Ukrainian Embroidery (Vyshyvanka) ",
           media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/LESAjiQ4HrY" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                <div class="media-item">
                    <iframe width="100%" height="200" src="https://www.youtube.com/embed/-2q_TZQ_8vI" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                     <div class="video-caption">Embroidery</div>
                </div>
            </div>
            `,

            description: `
                <p>Poltava is known for delicate white-on-white embroidery, called vyshyvanka. Each region of Ukraine has its own embroidery patterns and colors, symbolizing protection and identity. Ukrainians wear vyshyvankas on national holidays with pride.</p>
            `
        },

        kosiv: {
            title: "Kosiv — Hutsul Ceramics", 
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/nuj0vVCeO-4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/pgkZia6B2g0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">Hutsul Ceramics</div>
                </div>
            </div>
        `,
            description: `
                <p>Kosiv is famous for its traditional Hutsul ceramics — handmade pottery with green, yellow, and brown patterns. The designs often feature mountains, animals, and daily life of the Hutsuls. This craft is recognized by UNESCO as part of the Intangible Cultural Heritage of Humanity.</p>
            `
        },

        kyiv: {
            title: "Kyiv — Pysanka (Easter Egg Art)",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/cZHqyup_rEw" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/JD8BV0-SGpo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">Pysanka</div>
                </div>
                </div>
                `,
            description: `
                <p>Kyiv region keeps the tradition of pysanka — decorating eggs with wax and dyes. Each symbol and color has meaning: red for love, black for eternity, and white for purity. This ancient art connects generations and celebrates spring and life.</p>
            `
        },

        kharkiv: {
            title: "Kharkiv — Academic and Industrial Center",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/s0XQ6MNVYSM" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">View of City</div>
                    </div>
                </div>
            `,
            description: `
                <p>Kharkiv, Ukraine’s first capital, is a leading academic and industrial center known for its mix of Soviet constructivist and Baroque architecture. The city boasts world-class theaters, museums, and the iconic Derzhprom building. It preserves Slobozhanshchyna folk traditions such as unique embroidery, pottery, and choral music, while its universities have produced many distinguished scientists.</p>
            `
        },

        petrykivka: {
            title: "Petrykivka — Petrykivka Painting",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/CJnjtu14os8" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">Process of painting</div>
                    </div>

                    <div class="media-item">
                        <img src="img/0_s1BACI2P8yBTWSVJ.jpg" alt="Petrykivka painting" class="clickable-image">
                        <div class="video-caption">Petrykivka artwork</div>
                    </div>
                </div>
            `,
            description: `
                <p>Petrykivka painting is a world-known Ukrainian decorative art. Artists create bright floral patterns using fine brushes made of cat fur. Every element — flowers, birds, berries — symbolizes happiness and prosperity. It was added to UNESCO’s list in 2013.</p>
            `
        },

        dnipro: {
            title: "Dnipro — Cossack Songs of the Dnipro Region",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/OpeOq0dXJRE" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/czQHS-9GYiY" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">Cossack Songs of the Dnipro Region</div>
                </div>
            </div>
            `,
            description: `
                <p>The Dnipro region is the heart of Ukrainian Cossack traditions. Local songs, often performed by male choirs, tell stories about bravery, freedom, and love for the homeland. These Cossack songs are also part of UNESCO’s cultural heritage list.</p>
            `
        },

        odesa: {
            title: "Odesa — Humor and Song",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/2YGpueIW0Z4" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                <div class="media-item">
                    <iframe width="100%" height="200" src="https://www.youtube.com/embed/OWQKzGg-Fnw" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                <div class="video-caption">Odesa Humor</div>
            </div>
        </div>
    `,
    description: `
        <p>Odesa is famous for its humor, warm-hearted people, and unique folk songs. The city’s multicultural history shaped a bright and witty style of storytelling and performance that Ukrainians proudly call “Odesa humor.”</p>
    `
},

        kherson: {
            title: "Kherson - Agricultural Heritage", 
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/iIzsO7wW5sw" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">Kherson watermelon</div>
                    </div>
                    
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/k8I1Jtuukg0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">View of City</div>
                    </div>
                    </div>
                `,
            description: `
                <p>Kherson region is famous for its agricultural traditions and fertile lands. The area is particularly renowned for its delicious watermelons, which have become a symbol of the region. The region is known for traditional farmsteads, cultivation of wheat, sunflowers, and melon crops. Kherson develops organic farming, preserving local varieties of fruits and vegetables.</p>
                
                <h2>Initiation of Seafarers into the MAC KSMA</h2>
                
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/XBvfkJLqdKM" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">Initiation of sailors</div>
                    </div>

                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/Ll1dB_DmHA8" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">Machining in Kherson</div>
                    </div>
                </div>
            `
        },

        chernihiv: {
            title: "Chernihiv - Bandura Music",
            media: `
                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/yvzWxxqIV-A" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    <div class="video-caption">View of City</div>
                </div>

                <div class="media-row">
                    <div class="media-item">
                        <iframe width="100%" height="200" src="https://www.youtube.com/embed/5xX67HOUKLc" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div class="video-caption">Bandura Music</div>
                    </div>
                </div>
            `,
            description: `
                <p>Chernihiv is a major center for traditional Ukrainian bandura music. The city preserves ancient musical traditions.
                Chernihiv's bandura style features lyrical melodies and intricate fingerpicking. The city hosts annual bandura festivals.
                Local craftsmen continue handcrafting banduras using traditional techniques.</p>
            `
        }
    };

    // Enhanced fullscreen function
    window.openFullscreen = function(img) {
        const fullscreenDiv = document.createElement('div');
        fullscreenDiv.className = 'fullscreen-overlay';
        fullscreenDiv.setAttribute('role', 'dialog');
        fullscreenDiv.setAttribute('aria-modal', 'true');
        fullscreenDiv.setAttribute('aria-label', 'Fullscreen image view');

        const fullscreenImg = document.createElement('img');
        fullscreenImg.src = img.src;
        fullscreenImg.alt = img.alt || 'Fullscreen view';
        fullscreenImg.className = 'fullscreen-overlay__img';

        const closeButton = document.createElement('button');
        closeButton.className = 'fullscreen-close';
        closeButton.innerHTML = '×';
        closeButton.setAttribute('aria-label', 'Close fullscreen view');

        fullscreenDiv.appendChild(closeButton);
        fullscreenDiv.appendChild(fullscreenImg);
        document.body.appendChild(fullscreenDiv);

        document.body.style.overflow = 'hidden';

        const removeOverlay = () => {
            if (document.body.contains(fullscreenDiv)) {
                document.body.removeChild(fullscreenDiv);
            }
            document.body.style.overflow = '';
            document.removeEventListener('keydown', onKeyDown);
        };

        const onOverlayClick = (e) => {
            if (e.target === fullscreenDiv) {
                removeOverlay();
            }
        };

        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                removeOverlay();
            }
        };

        fullscreenDiv.addEventListener('click', onOverlayClick);
        closeButton.addEventListener('click', removeOverlay);
        document.addEventListener('keydown', onKeyDown);

        closeButton.focus();
    };

    // Handle location clicks
    const handleLocationClick = (location, locationId) => {
        const data = locationData[locationId];
        
        if (!data) {
            console.error('No data found for location:', locationId);
            return;
        }

        contentDisplay.innerHTML = `
            <div class="location-content">
                <h2>${data.title}</h2>
                <div class="media-container">
                    <div class="media-content">
                        ${data.media}
                    </div>
                </div>
                <div class="description-content">
                    ${data.description}
                </div>
            </div>
        `;

        const clickableImages = contentDisplay.querySelectorAll('.clickable-image');
        clickableImages.forEach(img => {
            img.addEventListener('click', () => openFullscreen(img));
        });

        locations.forEach(loc => {
            loc.classList.remove('active');
        });
        location.classList.add('active');

        if (window.innerWidth < 768) {
            contentDisplay.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    };

    // Initialize location event listeners
    locations.forEach(location => {
        const locationId = location.getAttribute('data-location');
        
        location.addEventListener('click', () => {
            handleLocationClick(location, locationId);
        });

        location.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLocationClick(location, locationId);
            }
        });

        if ('ontouchstart' in window) {
            let touchStartTime;
            
            location.addEventListener('touchstart', (e) => {
                touchStartTime = Date.now();
                e.preventDefault();
            });
            
            location.addEventListener('touchend', (e) => {
                const touchDuration = Date.now() - touchStartTime;
                if (touchDuration < 300) {
                    handleLocationClick(location, locationId);
                }
                e.preventDefault();
            });
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (event) => {
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }

        const activeLocation = document.querySelector('.location.active');
        if (!activeLocation) return;

        const allLocations = Array.from(locations);
        const currentIndex = allLocations.indexOf(activeLocation);
        let nextIndex;

        switch(event.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                nextIndex = (currentIndex + 1) % allLocations.length;
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                nextIndex = (currentIndex - 1 + allLocations.length) % allLocations.length;
                break;
            case 'Home':
                nextIndex = 0;
                break;
            case 'End':
                nextIndex = allLocations.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        allLocations[nextIndex].click();
        allLocations[nextIndex].focus();
    });

    // Initialize the application
    const initApp = () => {
        // Load first location
        setTimeout(() => {
            if (locations.length > 0) {
                locations[0].click();
            }
        }, 100);
    };

    // Start the app
    initApp();
});