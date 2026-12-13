// src/contact.jsx
import React, { useState } from 'react';
import { BsHeadset } from "react-icons/bs";
import { FiArrowRight } from "react-icons/fi";
import Swal from 'sweetalert2';
import SEO from './seo';

const API_BASE = import.meta.env.VITE_API_URL;

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch(`${API_BASE}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();

            if (res.ok && data.success) {
                setLoading(false);
                const clientName = formData.name;
                const clientEmail = formData.email;
                setFormData({ name: '', email: '', subject: '', message: '' });

                Swal.fire({
                    icon: 'success',
                    title: '<span class="cl-swal-title">Message Envoyé !</span>',
                    html: `
                        <div class="cl-swal-content">
                            <p class="cl-swal-lead">
                                Merci <strong>${clientName}</strong>, votre message a bien été transmis à notre service conciergerie.
                            </p>
                            <p class="cl-swal-info">
                                Un conseiller vous répondra sur <strong>${clientEmail}</strong> sous 24h ouvrées.
                            </p>
                        </div>
                    `,
                    confirmButtonText: 'D’accord',
                    buttonsStyling: false,
                    customClass: {
                        popup: 'cl-swal-popup',
                        confirmButton: 'cl-swal-btn',
                        icon: 'cl-swal-icon'
                    }
                });
            } else {
                setLoading(false);
                Swal.fire({
                    icon: 'error',
                    title: '<span class="cl-swal-title">Une erreur est survenue</span>',
                    text: data.message || "Impossible d'envoyer votre message pour le moment.",
                    confirmButtonText: 'Réessayer',
                    buttonsStyling: false,
                    customClass: {
                        popup: 'cl-swal-popup',
                        confirmButton: 'cl-swal-btn'
                    }
                });
            }
        } catch {
            setLoading(false);
            Swal.fire({
                icon: 'error',
                title: '<span class="cl-swal-title">Erreur de connexion</span>',
                text: "Impossible de joindre le serveur. Veuillez vérifier votre connexion.",
                confirmButtonText: 'Fermer',
                buttonsStyling: false,
                customClass: {
                    popup: 'cl-swal-popup',
                    confirmButton: 'cl-swal-btn'
                }
            });
        }
    };

    return (
        <div>
            <SEO
                title="Contact & Conciergerie"
                description="Contactez notre service client et conciergerie Central Luxe par message, email ou WhatsApp pour tout conseil horloger ou suivi de commande."
            />

            <section className="cl-innerhero cl-innerhero--contact">
                <div className="container cl-innerhero-inner">
                    <h1 className="cl-innerhero-title">Nous <span>Contacter</span></h1>
                </div>
            </section>

            <section className="cl-contactus">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">01</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Échangeons <span>Ensemble</span></h2>
                        </div>
                    </div>

                    <div className="cl-fidelite-head">
                        <h3 className="cl-fidelite-title">
                            Nous sommes à votre <span>écoute</span>
                        </h3>
                    </div>

                    <div className="cl-contactus-grid">
                        {/* Visuel gauche : PNG sans fond dans le cercle */}
                        <div className="cl-contactus-visual">
                            <div className="cl-contactus-circle" aria-hidden="true" />

                            <div className="cl-contactus-avatar">
                                <img
                                    src="/01.png"
                                    alt="Conseillère Central Luxe au téléphone"
                                />
                            </div>

                            <div className="cl-contactus-bubble" aria-hidden="true">
                                <BsHeadset />
                            </div>
                        </div>

                        {/* Formulaire à droite */}
                        <form className="cl-contactus-form" onSubmit={handleSubmit}>
                            <div className="cl-contactus-row">
                                <div className="cl-contactus-field">
                                    <label htmlFor="name">Nom &amp; Prénom</label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Votre nom complet"
                                    />
                                </div>
                                <div className="cl-contactus-field">
                                    <label htmlFor="email">Adresse e-mail</label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="exemple@email.com"
                                    />
                                </div>
                            </div>

                            <div className="cl-contactus-field">
                                <label htmlFor="subject">Sujet</label>
                                <input
                                    id="subject"
                                    type="text"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="Objet de votre message"
                                />
                            </div>

                            <div className="cl-contactus-field">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Écrivez votre message..."
                                />
                            </div>

                            <button type="submit" className="btn-secondary cl-contactus-btn" disabled={loading}>
                                {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                                <span><FiArrowRight /></span>
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}