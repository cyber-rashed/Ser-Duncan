// ========== MAIN SCRIPT ==========
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ELEMENTS =====
    const body = document.getElementById('main-body');
    const lightBtn = document.getElementById('lightModeBtn');
    const darkBtn = document.getElementById('darkModeBtn');
    const langBtn = document.getElementById('langToggleBtn');
    const langText = document.getElementById('langText');
    
    // ===== STATE =====
    let currentLang = 'en';
    
    // ===== FUNCTION TO UPDATE UI BASED ON LANGUAGE =====
    function updateLanguage(lang) {
        const t = translations[lang];
        
        // Update navigation
        document.querySelector('.nav-links a[href="#home"]').textContent = t.navHome;
        document.querySelector('.nav-links a[href="#certifications"]').textContent = t.navCerts;
        document.querySelector('.nav-links a[href="#social"]').textContent = t.navSocial;
        document.querySelector('.nav-links a[href="#about"]').textContent = t.navAbout;
        
        // Update hero
        document.querySelector('.badge-id').innerHTML = `<i class="fas fa-crown"></i> ${t.badgeId}`;
        document.querySelector('.jordan-tag').innerHTML = `<i class="fas fa-location-dot"></i> ${t.jordan}`;
        document.querySelector('.university-badge').innerHTML = `<i class="fas fa-university"></i> ${t.universityBadge}`;
        document.querySelector('.hero-terminal').innerHTML = `<i class="fas fa-terminal"></i> ${t.heroTerminal}`;
        
        // Update about
        document.querySelector('.about-title-text').textContent = t.aboutTitle;
        document.querySelector('.about-text').innerHTML = t.aboutText;
        
        // Update skills (keep icons, update text)
        const skillBadges = document.querySelectorAll('.skill-badge');
        if (skillBadges.length >= 7) {
            skillBadges[0].innerHTML = `<i class="fas fa-code"></i> ${t.skillCpp}`;
            skillBadges[1].innerHTML = `<i class="fas fa-shield-hal"></i> ${t.skillPentest}`;
            skillBadges[2].innerHTML = `<i class="fas fa-flask"></i> ${t.skillReverse}`;
            skillBadges[3].innerHTML = `<i class="fas fa-key"></i> ${t.skillCrypto}`;
            skillBadges[4].innerHTML = `<i class="fas fa-flag"></i> ${t.skillCtf}`;
            skillBadges[5].innerHTML = `<i class="fas fa-bolt"></i> ${t.skillThreat}`;
            skillBadges[6].innerHTML = `<i class="fas fa-globe"></i> ${t.skillWeb}`;
        }
        
        // Update challenge banner
        document.querySelector('.challenge-text').textContent = t.challengeText;
        document.querySelector('.challenge-tag').innerHTML = `<i class="fas fa-trophy"></i> ${t.challengeTag}`;
        
        // Update certifications title
        document.querySelector('.certs-title').textContent = t.certsTitle;
        
        // Update social section
        document.querySelector('.social-title').textContent = t.socialTitle;
        
        // Update social links text (keep icons)
        const socialItems = document.querySelectorAll('.social-item');
        if (socialItems.length >= 6) {
            socialItems[0].innerHTML = `<i class="fab fa-instagram"></i> ${t.socialInstagram}`;
            socialItems[1].innerHTML = `<i class="fab fa-linkedin-in"></i> ${t.socialLinkedin}`;
            socialItems[2].innerHTML = `<i class="fab fa-snapchat"></i> ${t.socialSnapchat}`;
            socialItems[3].innerHTML = `<i class="fas fa-ribbon"></i> ${t.socialCredly}`;
            socialItems[4].innerHTML = `<i class="fab fa-discord"></i> ${t.socialDiscord}`;
            socialItems[5].innerHTML = `<i class="fas fa-envelope"></i> ${t.socialEmail}`;
        }
        
        // Update social tags
        const socialTags = document.querySelector('.social-tags');
        if (socialTags) {
            socialTags.innerHTML = `
                <span><i class="fas fa-bolt"></i> ${t.tagHackviser}</span>
                <span><i class="fas fa-shield"></i> ${t.tagIbm}</span>
                <span><i class="fas fa-network-wired"></i> ${t.tagCisco}</span>
                <span><i class="fas fa-flag"></i> ${t.tagChallenges}</span>
                <span><i class="fas fa-id-card"></i> ${t.tagSerDuncan}</span>
                <span><i class="fas fa-university"></i> ${t.tagJust}</span>
                <span><i class="fas fa-envelope"></i> raabualnasser24@cit.just.edu.jo</span>
            `;
        }
        
        // Update footer
        document.querySelector('.footer-name').textContent = t.footerName;
        document.querySelector('.footer-tags').innerHTML = `<i class="fas fa-laptop-code"></i> ${t.footerTags}`;
        document.querySelector('.footer-root').textContent = t.footerRoot;
        
        // Update language button text
        langText.textContent = lang === 'en' ? 'EN' : 'AR';
    }
    
    // ===== LIGHT MODE =====
    lightBtn.addEventListener('click', function() {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        lightBtn.style.background = "#ffdd99";
        darkBtn.style.background = "#00000033";
    });
    
    // ===== DARK MODE =====
    darkBtn.addEventListener('click', function() {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        darkBtn.style.background = "#004466";
        lightBtn.style.background = "#00000033";
    });
    
    // ===== LANGUAGE TOGGLE =====
    langBtn.addEventListener('click', function() {
        if (currentLang === 'en') {
            // Switch to Arabic
            body.classList.add('arabic-mode');
            updateLanguage('ar');
            currentLang = 'ar';
            langBtn.style.background = "#994466";
        } else {
            // Switch to English
            body.classList.remove('arabic-mode');
            updateLanguage('en');
            currentLang = 'en';
            langBtn.style.background = "#00000033";
        }
    });
    
    // ===== INITIAL SETUP =====
    body.classList.add('dark-mode');
    darkBtn.style.background = "#004466";
    updateLanguage('en');
    
});