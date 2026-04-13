import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  // Form ka status dikhane ke liye state (Sending, Success, wagaira)
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    
    const formData = new FormData(event.target);
    
    // Yahan apni Web3Forms ki Access Key daalo 👇
    formData.append("access_key", "07b2b294-a69a-4e43-b14d-0f65f565a736");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully! ✅");
        event.target.reset(); // Form clear karne ke liye
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong! ❌");
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 px-4 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Get In <span className="text-cyan-400">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
          <p className="mt-4 text-slate-400">Have a project in mind or want to discuss a role? Let's talk.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:w-1/3"
          >
            <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 h-full">
              <h3 className="text-2xl font-semibold text-slate-100 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div>
                  <p className="text-slate-400 text-sm mb-1">Email</p>
                  <a href="mailto:jharishikesh010@gmail.com" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                    jharishikesh010@gmail.com
                  </a>
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm mb-1">Phone</p>
                  <p className="text-slate-200">+91 9395633703</p>
                </div>
                
                <div>
                  <p className="text-slate-400 text-sm mb-1">Location</p>
                  <p className="text-slate-200">Delhi, India</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            {/* Form tag me onSubmit function laga diya gaya hai */}
            <form onSubmit={onSubmit} className="space-y-6 bg-slate-800/30 p-8 rounded-xl border border-slate-700/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                  {/* name="name" lagana zaruri hai taaki Web3Forms data pehchan sake */}
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-400 mb-2">Your Email</label>
                  {/* name="email" added */}
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-400 mb-2">Message</label>
                {/* name="message" added */}
                <textarea 
                  id="message" 
                  name="message"
                  rows="5" 
                  required
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-slate-200 transition-colors resize-none"
                  placeholder="Hello, I'd like to talk about..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors duration-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
              >
                Send Message
              </button>

              {/* Status message yahan dikhega */}
              <span className="block text-center text-slate-300 mt-4">{result}</span>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;