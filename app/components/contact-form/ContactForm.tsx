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
  const addFeedback = () => {
    fetch(`/api/api/feedback`, {
      method: "POST",
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        feedback: formData.message,
      }),
      headers: {
        "content-type": "application/json",
      },
    })
      .then(async (response) => {
        const resp = await response.json();
        setStatusMsg(resp.message);
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((e) => console.log(e));
  };
  return (
    <div className="contact-form-wrap">
      {statusMsg ? (
        <p className="alert alert-success" role="alert">
          {statusMsg}
        </p>
      ) : (
        ""
      )}
      <form
        id="contact-form"
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          addFeedback();
        }}
      >
        <div className="row">
          <div className="col-md-12">
            <div className="form-group">
              <input
                id="name"
                className="form-control"
                name="name"
                placeholder={page.contact.name}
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
                placeholder={page.contact.email}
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
                  placeholder={page.contact.message}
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
    </div>
  );
};

export default ContactForm;
