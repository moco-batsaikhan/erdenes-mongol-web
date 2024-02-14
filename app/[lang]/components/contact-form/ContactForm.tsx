"use client";
import { useState, useEffect } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      setStatusMsg(data.message);
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      console.log(formData)
    } catch (error) {
      console.error('Error submitting form:', error);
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
            <button type="submit" id="contact-submit" className="theme-btn">Send Now</button>
          </div>
        </div>
        <span className="clearfix"></span>
      </form>
      <p id="contact-status-msg" >{statusMsg}</p>
    </div>
  );
};

export default ContactForm;
