"use client";

import { useState } from "react";
import { siteConfig } from "../config";
import styles from "./WhatsAppFloat.module.css";

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false);

  const message = encodeURIComponent(siteConfig.contact.whatsappMessage);

  return (
    <div className={styles.wrapper}>
      {showTooltip && (
        <div className={styles.tooltip}>
          Chat with us on WhatsApp
        </div>
      )}
      <a
        href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
        aria-label="Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff">
          <path d="M16.004 0C7.165 0 0 7.163 0 16.001c0 2.82.737 5.574 2.138 8.005L.073 32l8.17-2.14A15.94 15.94 0 0 0 16.004 32C24.837 32 32 24.837 32 16.001 32 7.163 24.837 0 16.004 0zm0 29.39a13.36 13.36 0 0 1-6.82-1.867l-.49-.29-5.076 1.33 1.355-4.947-.318-.506A13.326 13.326 0 0 1 2.61 16.001c0-7.39 6.013-13.39 13.394-13.39 7.38 0 13.387 6 13.387 13.39 0 7.38-6.007 13.39-13.387 13.39zm7.34-10.03c-.403-.2-2.382-1.174-2.75-1.31-.37-.132-.638-.2-.906.2-.268.4-1.04 1.31-1.274 1.578-.235.268-.47.3-.872.1-.402-.2-1.698-.625-3.234-1.994-1.195-1.065-2.002-2.38-2.236-2.782-.234-.402-.025-.619.176-.82.18-.18.402-.468.603-.703.2-.234.268-.4.402-.668.134-.268.067-.502-.033-.703-.1-.2-.906-2.184-1.242-2.99-.327-.785-.66-.678-.906-.69-.235-.012-.502-.014-.77-.014-.268 0-.703.1-1.072.502-.368.4-1.407 1.374-1.407 3.352 0 1.978 1.44 3.89 1.64 4.158.2.268 2.835 4.328 6.872 6.07.96.414 1.71.661 2.294.847.964.306 1.842.263 2.536.16.774-.116 2.382-.974 2.718-1.913.335-.94.335-1.746.235-1.913-.1-.168-.368-.268-.77-.47z"/>
        </svg>
      </a>
      {/* Second WhatsApp number */}
      <a
        href={`https://wa.me/${siteConfig.contact.whatsappNumber2}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.button} ${styles.buttonSecondary}`}
        aria-label="Chat on WhatsApp (alternate)"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="#fff" stroke="#fff" strokeWidth="0">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
      </a>
    </div>
  );
}
