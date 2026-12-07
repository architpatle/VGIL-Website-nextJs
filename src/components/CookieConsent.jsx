
"use client";

import { useEffect, useState } from "react";
import "./CookieConsent.css";

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("vgil-cookie-consent");

        if (!consent) {
            setShowBanner(true);
        }
    }, []);

    const saveConsent = (choice) => {
        localStorage.setItem(
            "vgil-cookie-consent",
            JSON.stringify({
                necessary: true,
                analytics: choice === "accepted",
                marketing: choice === "accepted",
                updatedAt: new Date().toISOString(),
            })
        );

        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="cookie-consent-banner" role="dialog" aria-label="Cookie preferences">
            <div className="cookie-consent-content">
                <div>
                    <h2>We Value Your Privacy</h2>
                    <p>
                        We use cookies to improve your browsing experience, understand
                        website usage, and support our services. You can accept or reject
                        optional cookies. Read our{" "}
                        <a href="/privacy">Privacy Policy</a> for more information.
                    </p>
                </div>

                <div className="cookie-consent-actions">
                    <button type="button" onClick={() => saveConsent("rejected")}>
                        Reject All
                    </button>

                    <button type="button" onClick={() => saveConsent("accepted")}>
                        Accept All
                    </button>
                </div>
            </div>
        </div>
    );
}
