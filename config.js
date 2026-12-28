// ==========================================
// RAJA PHOTOGRAPHY - CENTRAL CONFIGURATION
// Sirf yahan WhatsApp Number aur Message change karein
// Pura website ke HAR button par yahi number & msg lagega
// ==========================================

const SITE_CONFIG = {
    // 1. WhatsApp Number (Country code ke sath bina + ya space ke)
    whatsappNumber: "917995618317",

    // 2. Single WhatsApp Message (Har button click par yahi msg jayega)
    whatsappMessage: "Hello Raja Photography! Mujhe photoshoot booking ke baare me enquiry karni hai.",

    // 3. Display details (optional)
    phoneNumberDisplay: "09824543891",
    email: "info@rajaphotography.com",
    locationShort: "Ramdev Nagar, Ahmedabad",
    fullAddress: "Wide Angle Multiplex, Sarkhej - Gandhinagar Hwy, Ramdev Nagar, Ahmedabad, Gujarat 380015"
};

function getWhatsAppUrl() {
    const cleanNum = String(SITE_CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const waUrl = getWhatsAppUrl();

    // All action links / service links / call / map / floating WA use the exact SAME URL
    document.querySelectorAll("[data-wa-link], [data-call-link], [data-map-link], [data-service-wa]").forEach(el => {
        el.setAttribute("href", waUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
    });

    // Global click handler: EVERY button/CTA redirects to the SAME WhatsApp number & message
    document.addEventListener("click", (e) => {
        const target = e.target.closest("a, button");
        if (!target) return;

        // Ignore mobile menu toggle, page navigation links, and policy tabs
        if (target.id === "mobile-menu-btn") return;
        if (target.hasAttribute("data-page-nav")) return;
        if (target.hasAttribute("data-policy-toggle")) return;

        const href = target.getAttribute("href") || "";
        const isActionButton =
            target.tagName === "BUTTON" ||
            target.hasAttribute("data-wa-link") ||
            target.hasAttribute("data-call-link") ||
            target.hasAttribute("data-map-link") ||
            target.hasAttribute("data-service-wa") ||
            href === "#" ||
            href.startsWith("tel:") ||
            href.startsWith("mailto:") ||
            href.includes("wa.me") ||
            href.includes("whatsapp") ||
            href.includes("maps.google");

        if (isActionButton) {
            e.preventDefault();
            window.open(getWhatsAppUrl(), "_blank", "noopener,noreferrer");
        }
    });

    // Text bindings
    document.querySelectorAll("[data-phone-text]").forEach(el => {
        el.textContent = SITE_CONFIG.phoneNumberDisplay;
    });
    document.querySelectorAll("[data-email-link]").forEach(el => {
        el.setAttribute("href", waUrl);
        el.textContent = SITE_CONFIG.email;
    });
    document.querySelectorAll("[data-address-text]").forEach(el => {
        el.textContent = SITE_CONFIG.fullAddress;
    });
    document.querySelectorAll("[data-location-short]").forEach(el => {
        el.textContent = SITE_CONFIG.locationShort;
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // Legal Tabs on Home Page
    const policyTabs = document.querySelectorAll("[data-policy-toggle]");
    const policyPanels = document.querySelectorAll("[data-policy-panel]");
    if (policyTabs.length > 0 && policyPanels.length > 0) {
        policyTabs.forEach(tab => {
            tab.addEventListener("click", () => {
                const targetId = tab.getAttribute("data-policy-toggle");
                policyTabs.forEach(t => t.classList.remove("active"));
                policyPanels.forEach(p => p.classList.remove("active"));
                tab.classList.add("active");
                const panel = document.getElementById(targetId);
                if (panel) panel.classList.add("active");
            });
        });
    }
});
