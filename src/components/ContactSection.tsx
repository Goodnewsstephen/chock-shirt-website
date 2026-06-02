import { MapPin, Phone, Mail } from "lucide-react";
import { motion } from "motion/react";

export function ContactSection() {
  const customEasing = [0.16, 1, 0.3, 1];

  return (
    <section className="w-full bg-[#1A1A1A] py-20 px-4 md:px-12 font-body text-white">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Column - Info Cards */}
        <div className="flex flex-col gap-6 lg:w-[35%]">
          {/* Address */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing }}
            className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#E93A6D]/40 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E93A6D]/20 transition-colors cursor-pointer">
              <MapPin className="text-[#E93A6D] w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Address</h3>
              <p className="text-white/70 text-sm font-normal m-0 mt-1 cursor-pointer hover:text-white transition-colors">Port Harcourt, River state</p>
            </div>
          </motion.div>

          {/* Call Me */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing, delay: 0.1 }}
            className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#E93A6D]/40 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E93A6D]/20 transition-colors">
              <Phone className="text-[#E93A6D] w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Call Me</h3>
              <p className="text-white/70 text-sm font-normal m-0 mt-1 cursor-pointer hover:text-white transition-colors">08143949017</p>
            </div>
          </motion.div>

          {/* Email Me */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: customEasing, delay: 0.2 }}
            className="bg-[#242424] border border-white/5 rounded-xl p-6 flex flex-row items-center gap-6 group hover:border-[#E93A6D]/40 transition-colors"
          >
            <div className="w-12 h-12 rounded-full bg-[#352528] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E93A6D]/20 transition-colors">
              <Mail className="text-[#E93A6D] w-5 h-5" />
            </div>
            <div className="flex flex-col gap-1 text-left overflow-hidden">
              <h3 className="text-white font-semibold text-lg tracking-wide m-0 leading-none">Email Me</h3>
              <p className="text-white/70 text-sm font-normal m-0 text-ellipsis overflow-hidden mt-1 max-w-full break-all leading-tight cursor-pointer hover:text-white transition-colors">
                getintouchwithgoodnews@gmail.com
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: customEasing, delay: 0.3 }}
          className="bg-[#242424] border border-white/5 rounded-xl p-8 lg:p-10 lg:w-[65%]"
        >
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col md:flex-row gap-6">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="flex-1 bg-transparent border border-white/10 rounded-md p-4 text-white placeholder:text-white/40 focus:border-[#E93A6D] outline-none transition-colors text-sm"
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                className="flex-1 bg-transparent border border-white/10 rounded-md p-4 text-white placeholder:text-white/40 focus:border-[#E93A6D] outline-none transition-colors text-sm"
              />
            </div>
            <input 
              type="text" 
              placeholder="Subject" 
              className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white placeholder:text-white/40 focus:border-[#E93A6D] outline-none transition-colors text-sm"
            />
            <textarea 
              rows={6} 
              placeholder="Message" 
              className="w-full bg-transparent border border-white/10 rounded-md p-4 text-white placeholder:text-white/40 focus:border-[#E93A6D] outline-none transition-colors resize-none text-sm"
            ></textarea>
            
            <div className="flex justify-center md:justify-center mt-2">
              <button className="px-10 py-3.5 bg-[#E93A6D] hover:bg-[#C32B53] hover:shadow-[0_0_15px_rgba(233,58,109,0.3)] text-white font-semibold rounded-md transition-all shadow-sm w-full md:w-auto md:min-w-[200px]">
                Send Message
              </button>
            </div>
          </form>
        </motion.div>
        
      </div>
    </section>
  );
}
