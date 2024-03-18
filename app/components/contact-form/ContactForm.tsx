"use client";
import { useState, useEffect } from "react";
import { Locale } from "@/i18n.config";
import axios from "axios";

const ContactForm = ({
  baseURL,
  lang,
  page,
}: {
  baseURL: string | undefined;
  lang: Locale;
  page: any;
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMsg, setStatusMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${baseURL}/api/feedback`, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
        data: JSON.stringify({
          name: formData.name,
          email: formData.email,
          feedback: formData.message,
        }),
      });

      const data = response.data;
      console.log("data", data);
      setStatusMsg(data.message);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="contact-form-wrap">
      <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-12">
            <div className="form-group">
              <input
                id="name"
                className="form-control"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                type="text"
              />
            </div>
          </div>
          <div className="col-md-12">
            <div className="form-group">
              <input
                id="email"
                className="form-control"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                type="email"
              />
            </div>
          </div>
          <div className="col-md-12">
            <div className="contact-message">
              <div className="form-group">
                <textarea
                  id="message"
                  className="form-control textarea"
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>
            <button type="submit" id="contact-submit" className="theme-btn">
              {page.contact.button}
            </button>
          </div>
        </div>
        <span className="clearfix"></span>
      </form>
      <p id="contact-status-msg">{statusMsg}</p>
    </div>
  );
};

export default ContactForm;
