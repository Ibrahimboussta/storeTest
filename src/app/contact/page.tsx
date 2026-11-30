'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Globe } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="pt-32 pb-20 px-5 md:px-16 min-h-screen">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-20">
          <span className="font-label-md text-sm text-primary tracking-widest uppercase mb-4 block text-center">Contact</span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-4xl md:text-6xl text-on-surface text-center mb-8">
            Nous sommes à votre <span className="text-primary">écoute.</span>
          </h1>
          <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl mx-auto text-center">
            Une question sur nos produits, une demande de partenariat ou simplement envie de nous dire bonjour ? N'hésitez pas à nous contacter.
          </p>
        </div>

        <div className="">
          {/* Form Side */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 md:p-16 rounded-[3rem] border border-outline/5 shadow-[0_40px_80px_rgba(112,90,76,0.06)]"
            >
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Prénom</label>
                    <input type="text" className="w-full h-14 px-6 rounded-xl bg-surface-container-low border border-outline/10 focus:outline-none focus:border-primary transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Nom</label>
                    <input type="text" className="w-full h-14 px-6 rounded-xl bg-surface-container-low border border-outline/10 focus:outline-none focus:border-primary transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-label-md text-xs uppercase tracking-widest text-on-surface-variant">Message</label>
                  <textarea rows={6} className="w-full p-6 rounded-xl bg-surface-container-low border border-outline/10 focus:outline-none focus:border-primary transition-all resize-none"></textarea>
                </div>
                <button className="w-full h-16 bg-primary text-on-primary rounded-full font-label-md uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-primary-container transition-all shadow-xl shadow-primary/10">
                  <Send className="w-4 h-4" />
                  Envoyer le message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
