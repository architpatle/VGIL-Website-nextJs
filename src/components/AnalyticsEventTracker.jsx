
"use client";

import { useEffect } from "react";

export default function AnalyticsEventTracker() {
    useEffect(() => {
        const handleClick = (event) => {
            const link = event.target.closest("a");

            if (!link) return;

            const href = link.getAttribute("href") || "";

            let eventName = null;

            if (href.startsWith("tel:")) {
                eventName = "click_tel";
            } else if (href.startsWith("mailto:")) {
                eventName = "click_mailto";
            } else if (
                link.hasAttribute("download") ||
                /\.(pdf|docx?|xlsx?|pptx?|zip)(\?.*)?$/i.test(href)
            ) {
                eventName = "file_download";
            }

            if (!eventName) return;

            try {
                const savedConsent = localStorage.getItem("vgil-cookie-consent");
                const consent = savedConsent ? JSON.parse(savedConsent) : {};

                if (!consent.analytics) return;

                window.dataLayer = window.dataLayer || [];

                window.dataLayer.push({
                    event: eventName,
                    link_url: href,
                    link_text: link.innerText.trim(),
                });
            } catch (error) {
                console.error("Analytics tracking error:", error);
            }
        };

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    return null;
}
