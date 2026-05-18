/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Send, MapPin, Mail, Phone, Globe, Linkedin, Instagram, Github, Twitter, Loader2, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

export default function Contact() {
  // CONFIGURATION: Change your social IDs and contact info here
  const CONTACT_INFO = {
    email: "pankajkushwaha469.pk@gmail.com",
    phone: "+91-9904695383",
    location: "Vadodara, Gujarat, India",
    website: "-"
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/pankaj-kushwaha-700525154/' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/mr__pankaj__kush' },
    { name: 'GitHub', icon: Github, url: 'https://github.com/pankajkushwa' },
    { name: 'X', icon: Twitter, url: 'https://twitter.com/PankajKush84591' },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;

    setStatus('loading');
    setFeedback("");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Check content type and handle body carefully to avoid "Unexpected end of JSON input"
      const text = await response.text();
      let data: any = {};
      
      try {
        if (text) {
          data = JSON.parse(text);
        }
      } catch (e) {
        console.error("Non-JSON response received:", text);
        throw new Error(`Invalid server response (Status: ${response.status}). If you deployed this, ensure the Node.js backend is running correctly.`);
      }

      if (response.ok) {
        setStatus('success');
        setFeedback(data.message || "Requirement sent!");
        setFormData({ name: "", email: "", phone: "", message: "" });
        
        // Reset status after 3 seconds
        setTimeout(() => {
          setStatus('idle');
          setFeedback("");
        }, 3000);
      } else {
        throw new Error(data.error || data.message || `Server Error ${response.status}: Failed to send transmission`);
      }
    } catch (err: any) {
      console.error("Contact Form Submission Error:", err);
      setStatus('error');
      
      // Better error messaging for the user
      if (err.message.includes('Unexpected end of JSON input') || err.message.includes('JSON')) {
        setFeedback("Backend Connection Error: The server didn't respond correctly. Ensure you are running the app with 'npm run dev' or 'npm start'.");
      } else {
        setFeedback(err.message || "An unexpected error occurred.");
      }
    }
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div className="space-y-12">
            <div>
              <Reveal delay={0.2}>
                <div className="text-[#6366F1] font-mono text-xs tracking-widest uppercase mb-4 font-bold">
                  Transmission Interface
                </div>
              </Reveal>
              <Reveal delay={0.3} direction="right">
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 text-white leading-tight uppercase italic">
                  INITIATE <br /> <span className="text-[#6366F1] drop-shadow-[0_0_15px_rgba(99,102,241,0.3)] not-italic">CONTACT.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.4}>
                <p className="text-white/60 text-lg leading-relaxed max-w-md font-medium border-l-2 border-[#6366F1]/20 pl-6">
                  Ready to architect the future of embedded systems. Reach out for collaborations, consultations, or system design inquiries.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-6">
              {[
                { icon: MapPin, label: "Coordination", value: CONTACT_INFO.location },
                { icon: Mail, label: "Mainframe", value: CONTACT_INFO.email },
                { icon: Phone, label: "Hotline", value: CONTACT_INFO.phone },
                ...(CONTACT_INFO.website && CONTACT_INFO.website !== "-" ? [{ icon: Globe, label: "Network", value: CONTACT_INFO.website }] : []),
              ].map((item, idx) => (
                <Reveal key={idx} delay={0.5 + (idx * 0.1)}>
                  <div className="flex items-center gap-6 group cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#6366F1]/10 group-hover:border-[#6366F1]/30 transition-all group-hover:scale-110 duration-300">
                      <item.icon className="text-[#6366F1] w-5 h-5 group-hover:animate-pulse" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold">{item.label}</div>
                      <div className="text-white/90 font-bold group-hover:text-white transition-colors">{item.value}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="pt-8 space-y-4">
              <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest font-bold ml-1">Social_Connectors</div>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-[#6366F1]/50 hover:bg-[#6366F1]/5 transition-all text-white group"
                  >
                    <social.icon size={18} className="text-[#6366F1] group-hover:text-white transition-colors" />
                    <span className="text-xs font-mono font-bold tracking-wider">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-dark border border-white/10 p-10 rounded-[3rem] relative z-10 shadow-2xl overflow-hidden">
               <form onSubmit={handleSubmit} className="grid gap-6">
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest ml-4">Identity_Name</label>
                       <Input 
                        required
                        className="bg-white/10 border-white/20 rounded-2xl h-14 focus:border-[#6366F1] transition-all text-white placeholder:text-white/30" 
                        placeholder="Enter name..." 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest ml-4">Communication_Endpoint</label>
                       <Input 
                        required
                        type="email"
                        className="bg-white/10 border-white/20 rounded-2xl h-14 focus:border-[#6366F1] transition-all text-white placeholder:text-white/30" 
                        placeholder="Enter email..." 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                       />
                    </div>
                 </div>
                 
                 <div className="space-y-2">
                    <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest ml-4">Phone_Sequence (Optional)</label>
                    <Input 
                      className="bg-white/10 border-white/20 rounded-2xl h-14 focus:border-[#6366F1] transition-all text-white placeholder:text-white/30" 
                      placeholder="Enter phone number..." 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-mono text-white/50 uppercase tracking-widest ml-4">Instruction_Packet</label>
                    <Textarea 
                      required
                      className="bg-white/10 border-white/20 rounded-[2rem] min-h-[150px] focus:border-[#6366F1] transition-all pt-4 text-white placeholder:text-white/30" 
                      placeholder="Describe project requirements..." 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    />
                 </div>

                 <AnimatePresence>
                   {status === 'error' && (
                     <motion.div 
                       initial={{ opacity: 0, height: 0, y: -10 }} 
                       animate={{ opacity: 1, height: "auto", y: 0 }}
                       exit={{ opacity: 0, height: 0, y: -10 }}
                       className="flex items-center gap-2 text-red-400 bg-red-400/10 p-4 rounded-xl border border-red-400/20"
                     >
                       <AlertCircle size={18} />
                       <span className="text-sm font-medium">{feedback}</span>
                     </motion.div>
                   )}
                 </AnimatePresence>

                 <Button 
                   type="submit"
                   disabled={status === 'loading'}
                   className="w-full bg-[#6366F1] text-white hover:bg-[#6366F1]/90 font-black h-16 rounded-2xl glow-blue text-lg flex items-center justify-center gap-2 group disabled:opacity-50"
                 >
                   {status === 'loading' ? (
                     <Loader2 className="w-5 h-5 animate-spin" />
                   ) : (
                     <>
                        SEND TRANSMISSION
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </>
                   )}
                 </Button>
               </form>

               {/* Success Popup Overlay */}
               <AnimatePresence>
                 {status === 'success' && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
                   >
                     {/* Decorative Particles */}
                     <div className="absolute inset-0 overflow-hidden pointer-events-none">
                       {[...Array(12)].map((_, i) => (
                         <motion.div
                           key={i}
                           initial={{ 
                             x: "50%", 
                             y: "50%", 
                             scale: 0,
                             opacity: 1 
                           }}
                           animate={{ 
                             x: `${Math.random() * 100}%`, 
                             y: `${Math.random() * 100}%`,
                             scale: Math.random() * 2,
                             opacity: 0
                           }}
                           transition={{ 
                             duration: 2 + Math.random() * 2,
                             ease: "easeOut"
                           }}
                           className="absolute w-1 h-1 bg-white rounded-full"
                         />
                       ))}
                     </div>

                     <motion.div 
                        initial={{ scale: 0.9, y: 40, opacity: 0, rotateX: 45 }}
                        animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
                        exit={{ scale: 0.95, y: 20, opacity: 0, rotateX: -10 }}
                        transition={{ 
                          type: "spring", 
                          damping: 25, 
                          stiffness: 150,
                          duration: 0.6
                        }}
                        className="glass-dark border border-white/30 p-12 rounded-[3.5rem] shadow-[0_0_120px_rgba(99,102,241,0.4)] flex flex-col items-center gap-8 text-center mx-6 relative overflow-hidden backdrop-blur-2xl"
                     >
                        {/* Animated background rings */}
                        <motion.div 
                          animate={{ 
                            scale: [1, 1.5, 1], 
                            opacity: [0.03, 0.08, 0.03],
                            rotate: [0, 90, 0]
                          }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 border-[60px] border-white/10 rounded-full -m-32"
                        />

                        <motion.div 
                          initial={{ rotate: -90, scale: 0, opacity: 0 }}
                          animate={{ rotate: 0, scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2, type: "spring", stiffness: 250, damping: 15 }}
                          className="w-24 h-24 bg-white/20 rounded-3xl rotate-12 flex items-center justify-center border border-white/30 relative backdrop-blur-xl shadow-xl"
                        >
                           <motion.div
                             animate={{ 
                               scale: [1, 1.25, 1],
                               rotate: [0, 15, -15, 0]
                             }}
                             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                           >
                             <Sparkles className="w-12 h-12 text-[#6366F1] drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                           </motion.div>
                           
                           {/* Pulsing rings */}
                           {[1, 2, 3].map((i) => (
                             <motion.div 
                               key={i}
                               className="absolute inset-0 rounded-3xl bg-[#6366F1]/20"
                               animate={{ scale: [1, 1.5 + (i * 0.3)], opacity: [0.4, 0] }}
                               transition={{ 
                                 duration: 3, 
                                 repeat: Infinity, 
                                 delay: i * 0.7,
                                 ease: "easeOut" 
                               }}
                             />
                           ))}
                        </motion.div>

                        <div className="space-y-4 relative z-10">
                          <motion.div
                            initial={{ opacity: 0, filter: "blur(15px)", y: 10 }}
                            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                          >
                            <h3 className="text-4xl font-black tracking-tighter uppercase italic leading-none text-[#6366F1] drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]">
                              MESSAGE SENT
                            </h3>
                            <div className="h-1 w-16 bg-[#6366F1]/40 mx-auto mt-3 rounded-full" />
                          </motion.div>

                          <motion.p 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="text-white/90 font-mono text-[11px] uppercase tracking-[0.5em] font-bold max-w-[240px]"
                          >
                            {feedback}
                          </motion.p>
                        </div>

                        <div className="w-64 space-y-3 relative z-10">
                          <motion.div 
                            className="h-1 bg-white/10 w-full rounded-full overflow-hidden relative border border-white/5"
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "100%" }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                          >
                            <motion.div 
                              className="h-full bg-gradient-to-r from-transparent via-[#6366F1] to-transparent w-40 absolute"
                              animate={{ left: ["-150%", "250%"] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            />
                            <motion.div 
                              className="h-full bg-[#6366F1] shadow-[0_0_15px_#6366F1]"
                              initial={{ width: 0 }}
                              animate={{ width: "100%" }}
                              transition={{ duration: 3, ease: "linear" }}
                            />
                          </motion.div>
                          <div className="flex justify-between items-center px-1">
                            <motion.p
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 0.6 }}
                              transition={{ delay: 1 }}
                              className="text-[8px] font-mono uppercase tracking-[0.2em] font-bold text-[#6366F1]"
                            >
                              Sync_Active
                            </motion.p>
                            <motion.p
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 0.5 }}
                              transition={{ delay: 1.2 }}
                              className="text-[8px] font-mono uppercase tracking-[0.2em] font-bold text-white/50"
                            >
                              Closing_Packet...
                            </motion.p>
                          </div>
                        </div>
                     </motion.div>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
            
            {/* Background elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#06B6D4]/10 rounded-full blur-[100px] -z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
