import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.scss";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        TelegramOrInstagram: "",
        number: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs.send(
            "service_q9aka1j",      // ✅ SERVICE ID (sizniki)
            "template_9k5mccm", // ✅ templete id
            formData,
            "w5KVaY0dWghbvbxrQ"   // ✅ public key` 
        )

            .then(() => {
                alert("Muvaffaqiyatli amalga oshirildi✅");
                setFormData({ name: "", TelegramOrInstagram: "", number: "", message: "" });
            })
            .catch(() => {
                alert("Nimadr xato ketdi");
            });
    };

    return (
        <div className="contact">
            <div className="contact-box">
                <div className="contact-card">
                    <h2>Biz bilan bog‘lanish</h2>

                    <form onSubmit={handleSubmit} className="contanct-form">
                        <input
                            type="text"
                            name="name"
                            placeholder="Ismingiz"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="TelegramOrInstagram"
                            placeholder="Telegram / Instagram username"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="tel"
                            name="number"
                            placeholder="Telefon raqam"
                            value={formData.number}
                            onChange={handleChange}
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="kurs nomi"
                            value={formData.message}
                            onChange={handleChange}
                        />

                        <button type="submit">Yuborish</button>
                    </form>

                </div>
            </div>
        </div>
    );
}

export default Contact;
