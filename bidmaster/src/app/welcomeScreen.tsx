'use client';
import React from "react";
import ui from "./ui.module.css";

export default function WelcomeScreen({ onStart }: { onStart: () => void }) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-primary)",
                fontFamily: "'Poppins', sans-serif",
                textAlign: "center",
                transition: "background-color 0.3s ease, color 0.3s ease",
                padding: "2rem",
            }}
        >
            <h1
                style={{
                    fontSize: "2.4rem",
                    fontWeight: 600,
                    color: "var(--color-primary)",
                    marginBottom: "1.5rem",
                }}
            >
                Welcome to BidMaster
            </h1>

            <p
                style={{
                    fontSize: "1.1rem",
                    color: "var(--color-text-secondary)",
                    maxWidth: "480px",
                    marginBottom: "2rem",
                    lineHeight: 1.5,
                }}
            >
                Made by Owen Nguyen for CS3733
            </p>

            <button
                className={`${ui.button} ${ui.playButton}`}
                onClick={onStart}
                style={{
                    fontSize: "1.1rem",
                    padding: "1rem 2.5rem",
                    borderRadius: "12px",
                    fontWeight: 600,
                    boxShadow: "0 4px 12px rgba(122, 62, 255, 0.3)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) =>
                    ((e.target as HTMLButtonElement).style.transform = "translateY(-2px)")
                }
                onMouseLeave={(e) =>
                    ((e.target as HTMLButtonElement).style.transform = "translateY(0)")
                }
            >
                Play
            </button>
        </div>
    );
}
