import React, { useState } from "react";
import { Phone, MapPin, Wrench } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    issue: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi, I'm ${formData.name}. I need Kent RO service for: ${formData.issue}. Location: ${formData.location}. Phone: ${formData.phone}`;
    window.location.href = `tel:+911169314185`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-primary/10">
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6">Quick Booking</h3>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">Your Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">
          <Phone className="inline h-4 w-4 mr-2" />
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+91"
          className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">
          <MapPin className="inline h-4 w-4 mr-2" />
          Service Location
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Area / Locality"
          className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-foreground mb-2">
          <Wrench className="inline h-4 w-4 mr-2" />
          Service Type
        </label>
        <select
          name="issue"
          value={formData.issue}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
          required
        >
          <option value="">Select service type</option>
          <option value="Installation">RO Installation</option>
          <option value="Repair">RO Repair</option>
          <option value="AMC">Annual Maintenance (AMC)</option>
          <option value="Filter Change">Filter/Membrane Change</option>
          <option value="RO Servicing">General Servicing</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-all duration-300 hover:shadow-lg transform hover:scale-105"
      >
        Book Service Now
      </button>

      <p className="text-xs text-center text-muted-foreground">
        Our technician will call you within 2 hours
      </p>
    </form>
  );
}
