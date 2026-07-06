import { useState } from "react";
import emailjs from "@emailjs/browser";

const ContactForm = () => {
  const [form, setForm] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("✅ Message sent successfully!");

      setForm({
        from_name: "",
        from_email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("❌ Failed to send message.");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 space-y-6"
    >
      <input
        type="text"
        name="from_name"
        placeholder="Your Name"
        value={form.from_name}
        onChange={handleChange}
        required
        className="w-full p-4 rounded-xl bg-[#111827] border border-white/10 outline-none"
      />

      <input
        type="email"
        name="from_email"
        placeholder="Your Email"
        value={form.from_email}
        onChange={handleChange}
        required
        className="w-full p-4 rounded-xl bg-[#111827] border border-white/10 outline-none"
      />

      <textarea
        rows="6"
        name="message"
        placeholder="Write your message..."
        value={form.message}
        onChange={handleChange}
        required
        className="w-full p-4 rounded-xl bg-[#111827] border border-white/10 outline-none resize-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-cyan-400 text-black font-semibold py-4 rounded-xl hover:bg-cyan-300 transition-all disabled:opacity-70"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;