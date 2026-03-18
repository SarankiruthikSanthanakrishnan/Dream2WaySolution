import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 px-6 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-16 lg:gap-24">
          
          {/* LEFT: FORM */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white mb-6 border border-gray-200 shadow-sm">
               <span className="text-xs font-medium text-[#1E468D] uppercase tracking-wider">Drop Us A Message</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-semibold mb-6 text-gray-900 leading-tight">
              Start The <span className="text-[#1E468D]">Conversation</span>
            </h2>
            <p className="text-gray-600 font-light text-lg mb-10 leading-relaxed max-w-lg">
              Have a question or a project in mind? Send us a message and our
              team will get back to you shortly to discuss how we can help.
            </p>

            <form className="space-y-6 bg-white p-8 sm:p-10 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100">
              <div className="grid sm:grid-cols-2 gap-6">
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider pl-1">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider pl-1">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                    />
                 </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider pl-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                    />
                 </div>
                 <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider pl-1">Phone Number</label>
                    <input
                      type="text"
                      placeholder="+91 98765 43210"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all"
                    />
                 </div>
              </div>

              {/* Message */}
              <div className="space-y-1">
                 <label className="text-xs font-medium text-gray-500 uppercase tracking-wider pl-1">Message</label>
                 <textarea
                   rows="5"
                   placeholder="Tell us about your project or inquiry..."
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#47B3DF] focus:ring-1 focus:ring-[#47B3DF] transition-all resize-none"
                 ></textarea>
              </div>

              {/* Button */}
              <button 
                type="button" 
                className="inline-flex items-center justify-center gap-2 bg-[#1E468D] text-white px-8 py-4 rounded-xl font-medium hover:bg-[#15346b] transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] w-full sm:w-auto mt-4"
              >
                Send Message <Send className="w-4 h-4 ml-1" />
              </button>
            </form>
          </div>

          {/* RIGHT SIDE: CONTACT INFO CARDS */}
          <div className="flex flex-col gap-6 lg:mt-24">
            <div className="bg-gradient-to-br from-[#1E468D] to-[#0f244b] text-white p-8 sm:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
               {/* Decorative Shapes inside card */}
               <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/3"></div>
               <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#47B3DF] opacity-20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/3"></div>

               <div className="relative z-10">
                 <h3 className="text-2xl font-semibold mb-2">We're Here to Help</h3>
                 <p className="text-blue-100/70 font-light text-sm mb-10">Reach out directly via our primary channels.</p>

                 <div className="space-y-6">
                   <div className="flex items-center gap-5 hover:translate-x-1 transition-transform cursor-pointer">
                     <div className="w-14 h-14 bg-white/10 shrink-0 rounded-2xl border border-white/20 flex items-center justify-center text-[#47B3DF]">
                       <Phone className="w-6 h-6" />
                     </div>
                     <div>
                       <p className="text-blue-200/80 text-xs font-medium uppercase tracking-wider mb-1">Direct Call</p>
                       <p className="text-lg font-semibold tracking-wide">+91 987654321</p>
                     </div>
                   </div>

                   <div className="flex items-center gap-5 hover:translate-x-1 transition-transform cursor-pointer">
                     <div className="w-14 h-14 bg-white/10 shrink-0 rounded-2xl border border-white/20 flex items-center justify-center text-[#25D366]"> {/* Whatsapp Green tone internally */}
                       <MessageCircle className="w-6 h-6" />
                     </div>
                     <div>
                       <p className="text-blue-200/80 text-xs font-medium uppercase tracking-wider mb-1">WhatsApp</p>
                       <p className="text-lg font-semibold tracking-wide">+91 987654321</p>
                     </div>
                   </div>

                   <div className="flex items-center gap-5 hover:translate-x-1 transition-transform cursor-pointer">
                     <div className="w-14 h-14 bg-white/10 shrink-0 rounded-2xl border border-white/20 flex items-center justify-center text-red-400">
                       <Mail className="w-6 h-6" />
                     </div>
                     <div>
                       <p className="text-blue-200/80 text-xs font-medium uppercase tracking-wider mb-1">Email Support</p>
                       <p className="text-lg font-semibold tracking-wide">abc@gmail.com</p>
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Extra Info Box (Maps/Office) */}
            <div className="bg-white p-8 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 flex items-start gap-5">
               <div className="w-12 h-12 bg-[#EAF2F9] text-[#1E468D] rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
               </div>
               <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Our Office Location</h4>
                  <p className="text-gray-500 font-light text-sm leading-relaxed">
                    123 Digital Startup Lane, <br />
                    Tech Boulevard, Dream City 600001
                  </p>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
