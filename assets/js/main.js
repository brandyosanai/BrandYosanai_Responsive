document.addEventListener("DOMContentLoaded", () => {
    // 1. Determine Current Page for Active State Highlighting
    const currentPath = window.location.pathname;
    let currentPage = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    if (currentPage === '' || currentPage === 'index.php') {
        currentPage = 'index.html';
    }

    // 2. Inject Navbar Layout (Mathematically Centered 3-Column Grid)
    const navbarContainer = document.getElementById("navbar");
    if (navbarContainer) {
        navbarContainer.innerHTML = `
            <nav id="main-nav" class="fixed top-0 left-0 w-full z-50 bg-transparent px-6 lg:px-16 py-6 transition-all duration-500 border-b border-transparent">
                <div class="max-w-7xl mx-auto w-full grid grid-cols-2 md:grid-cols-3 items-center">
                    
                    <!-- Left Column: Logo (Aligned Left) -->
                    <div class="flex justify-start">
                        <a href="index.html" class="flex items-center gap-3 group">
                            <img src="./assets/images/logo.png" alt="Yosanai Logo" class="h-9 w-auto object-contain transition-transform group-hover:scale-105">
                        </a>
                    </div>

                    <!-- Center Column: Desktop Navigation Links (True Center Alignment) -->
                    <ul class="hidden md:flex items-center justify-center gap-12 font-sans text-[11px] tracking-[0.25em] uppercase">
                        <li><a href="index.html" class="nav-link text-stone-800 hover:text-[#B59424] transition-all duration-300 block font-medium">Home</a></li>
                        <li><a href="about.html" class="nav-link text-stone-800 hover:text-[#B59424] transition-all duration-300 block font-medium">About</a></li>
                        <li><a href="services.html" class="nav-link text-stone-800 hover:text-[#B59424] transition-all duration-300 block font-medium">Services</a></li>
                        <li><a href="blog.html" class="nav-link text-stone-800 hover:text-[#B59424] transition-all duration-300 block font-medium">BLOG</a></li>
                        <li><a href="contact.html" class="nav-link text-stone-800 hover:text-[#B59424] transition-all duration-300 block font-medium">Contact</a></li>
                    </ul>

                    <!-- Right Column: Action Button / Mobile Menu (Aligned Right) -->
                    <div class="flex justify-end items-center gap-4">
                        <a href="contact.html" class="hidden md:inline-block bg-[#0A1411] text-white font-sans text-[11px] uppercase tracking-[0.2em] px-7 py-3 rounded-full hover:bg-[#D4AF37] hover:text-[#0A1411] transition-all duration-300 shadow-sm">
                            Start a Project
                        </a>

                        <!-- Mobile Hamburger Menu Button -->
                        <button id="mobile-menu-btn" class="md:hidden text-stone-800 hover:text-[#B59424] focus:outline-none">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/>
                            </svg>
                        </button>
                    </div>
                </div>

                <!-- Mobile Flyout Menu Layout -->
                <div id="mobile-menu" class="hidden fixed inset-0 top-[80px] bg-white flex flex-col p-8 gap-6 text-xl font-serif tracking-wide border-t border-stone-100 transition-all duration-300">
                    <a href="index.html" class="mobile-nav-link text-stone-800 hover:text-[#B59424]">Home</a>
                    <a href="about.html" class="mobile-nav-link text-stone-800 hover:text-[#B59424]">About</a>
                    <a href="services.html" class="mobile-nav-link text-stone-800 hover:text-[#B59424]">Services</a>
                    <a href="blog.html" class="mobile-nav-link text-stone-800 hover:text-[#B59424]">Journal</a>
                    <a href="contact.html" class="mobile-nav-link text-stone-800 hover:text-[#B59424]">Contact</a>
                    <a href="contact.html" class="mt-4 block text-center bg-[#0A1411] text-white font-sans text-sm uppercase tracking-wider py-3.5 rounded-full">
                        Start a Project
                    </a>
                </div>
            </nav>
        `;

        // Mobile Menu Interactivity Toggle
        const menuBtn = document.getElementById("mobile-menu-btn");
        const mobileMenu = document.getElementById("mobile-menu");
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener("click", () => {
                mobileMenu.classList.toggle("hidden");
                // Toggle hamburger icon to X
                const isOpen = !mobileMenu.classList.contains("hidden");
                menuBtn.innerHTML = isOpen
                    ? `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/></svg>`
                    : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/></svg>`;
            });
            // Close menu when a link is tapped
            mobileMenu.querySelectorAll("a").forEach(link => {
                link.addEventListener("click", () => {
                    mobileMenu.classList.add("hidden");
                    menuBtn.innerHTML = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/></svg>`;
                });
            });
            // Close menu on resize to desktop
            window.addEventListener("resize", () => {
                if (window.innerWidth >= 768) {
                    mobileMenu.classList.add("hidden");
                    menuBtn.innerHTML = `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/></svg>`;
                }
            });
        }

        // Apply Active Page Color Highlighting
        const desktopLinks = navbarContainer.querySelectorAll(".nav-link");
        desktopLinks.forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("text-[#B59424]", "font-bold");
                link.classList.remove("text-stone-800");
            }
        });

        // Sticky Navigation Scroll Controller
        const mainNav = document.getElementById("main-nav");
        window.addEventListener("scroll", () => {
            if (window.scrollY > 40) {
                mainNav.classList.remove("py-6", "bg-transparent", "border-transparent");
                mainNav.classList.add("py-4", "bg-white/90", "backdrop-blur-md", "shadow-sm", "border-stone-200/50");
            } else {
                mainNav.classList.remove("py-4", "bg-white/90", "backdrop-blur-md", "shadow-sm", "border-stone-200/50");
                mainNav.classList.add("py-6", "bg-transparent", "border-transparent");
            }
        });
    }

    // 3. Inject Master Footer Layout
    const footerContainer = document.getElementById("footer");
    if (footerContainer) {
        footerContainer.innerHTML = `
            <footer class="bg-[#0A1411] text-stone-300 font-sans pt-20 pb-12 px-6 lg:px-16 rounded-t-[24px] sm:rounded-t-[32px] border-t border-stone-900">
                <div class="max-w-7xl mx-auto w-full flex flex-col gap-16">
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
                        <div class="flex flex-col gap-4">
                            <div class="flex items-center gap-2">
                                <img src="./assets/images/logo.png" alt="Yosanai" class="h-6 w-auto object-contain brightness-0 invert opacity-40">
                                <h3 class="font-serif text-xl text-[#D4AF37] tracking-wide font-normal">Yosanai</h3>
                            </div>
                            <p class="text-xs text-stone-400 leading-relaxed max-w-[260px]">
                                Architecting premium digital experiences through minimal aesthetics and profound heritage.
                            </p>
                            <p class="font-serif italic text-[11px] tracking-wide text-stone-500">The Thinking Behind Your Business</p>
                        </div>
                        <div class="flex flex-col gap-4">
                            <h4 class="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Navigation</h4>
                            <div class="flex flex-col gap-3 text-xs text-stone-400">
                                <a href="index.html" class="footer-link hover:text-white transition-colors duration-200">Home</a>
                                <a href="about.html" class="footer-link hover:text-white transition-colors duration-200">About</a>
                                <a href="services.html" class="footer-link hover:text-white transition-colors duration-200">Services</a>
                                <a href="blog.html" class="footer-link hover:text-white transition-colors duration-200">Journal</a>
                                <a href="contact.html" class="footer-link hover:text-white transition-colors duration-200">Contact</a>
                            </div>
                        </div>
                        <div class="flex flex-col gap-4">
                            <h4 class="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Connect</h4>
                            <div class="flex flex-col gap-2.5 text-xs text-stone-400">
                                <a href="#" class="hover:text-white transition-colors duration-200">Instagram</a>
                                <a href="#" class="hover:text-white transition-colors duration-200">LinkedIn</a>
                                <a href="#" class="hover:text-white transition-colors duration-200">WhatsApp</a>
                                <div class="pt-2 text-stone-500 text-[11px] leading-relaxed">
                                    <p class="text-stone-400 text-xs">Inquiries: <a href="mailto:info@yosanai.com" class="hover:text-[#D4AF37] transition-colors">info@yosanai.com</a></p>
                                    <p class="mt-1">Studio 102 Executive Area, Suite 500</p>
                                    <p>San Francisco, CA 94104</p>
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col gap-4">
                            <h4 class="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">Newsletter</h4>
                            <p class="text-xs text-stone-400">Insights delivered straight to your inbox.</p>
                            <form class="flex items-center border-b border-stone-800 pb-2 max-w-xs mt-1 w-full">
                                <input type="email" placeholder="Your Email" class="bg-transparent text-xs text-white focus:outline-none w-full placeholder-stone-600 border-none p-0 focus:ring-0">
                                <button type="submit" class="text-stone-400 hover:text-[#D4AF37] transition-colors ml-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </button>
                            </form>
                        </div>
                    </div>
                    <div class="pt-8 border-t border-stone-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-stone-600 tracking-wider">
                        <div>&copy; 2026 Brand Yosanai. All rights reserved.</div>
                        <div class="flex gap-6">
                            <a href="#" class="hover:text-stone-400 transition-colors duration-200">Privacy Policy</a>
                            <a href="#" class="hover:text-stone-400 transition-colors duration-200">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;

        // Highlight Active Link inside footer navigation
        const footerLinks = footerContainer.querySelectorAll(".footer-link");
        footerLinks.forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("text-[#D4AF37]", "font-medium");
                link.classList.remove("text-stone-400");
            }
        });
    }

    // 4. Safe Component Fade Entrance
    if (typeof gsap !== "undefined") {
        gsap.from("#main-nav", {
            y: -10,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out"
        });
    }

    // 5. Unified Custom Circle Cursor Injection & Tracking Logic
    if (!matchMedia('(pointer: coarse)').matches) {
        let cursor = document.getElementById("custom-cursor");
        
        if (!cursor) {
            cursor = document.createElement("div");
            cursor.id = "custom-cursor";
            
            Object.assign(cursor.style, {
                position: "fixed",
                width: "16px",
                height: "16px",
                border: "2px solid #D4AF37",
                backgroundColor: "rgba(212, 175, 55, 0.25)",
                borderRadius: "50%",
                pointerEvents: "none",
                zIndex: "99999",
                transform: "translate(-50%, -50%)",
                transition: "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.2s ease, width 0.2s ease, height 0.2s ease",
                left: "-100px",
                top: "-100px"
            });
            document.body.appendChild(cursor);
        }

        window.addEventListener("mousemove", (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        const updateInteractions = () => {
            const interactiveElements = document.querySelectorAll("a, button, input, textarea, form button, [role='button']");
            interactiveElements.forEach(el => {
                if (!el.dataset.cursorBound) {
                    el.dataset.cursorBound = "true";
                    
                    el.addEventListener("mouseenter", () => {
                        cursor.style.transform = "translate(-50%, -50%) scale(1.6)";
                        cursor.style.backgroundColor = "rgba(212, 175, 55, 0.45)";
                    });
                    el.addEventListener("mouseleave", () => {
                        cursor.style.transform = "translate(-50%, -50%) scale(1)";
                        cursor.style.backgroundColor = "rgba(212, 175, 55, 0.25)";
                    });
                }
            });
        };

        updateInteractions();
        const observer = new MutationObserver(updateInteractions);
        observer.observe(document.body, { childList: true, subtree: true });
    }
});