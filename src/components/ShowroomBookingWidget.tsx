import React, { useState } from "react";
import { Compass, Calendar, Check, Mail, User } from "lucide-react";

export default function ShowroomBookingWidget() {
  const [city, setCity] = useState("Milano Showroom");
  const [consultation, setConsultation] = useState("Bespoke Couture Tailoring");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("13:30");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [accessCode, setAccessCode] = useState("");

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setErrorMsg("Please select an appointment date.");
      return;
    }
    if (!fullName.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    // Generate random luxury pass serial
    const randDigits = Math.floor(1000 + Math.random() * 9000);
    setAccessCode(`NBS-VIP-${randDigits}`);
    setBooked(true);
    setErrorMsg("");
  };

  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-gold/20 bg-charcoal/90 p-4 font-sans text-beige-warm shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
        <Compass className="h-4 w-4 text-gold" />
        <span className="text-[10px] font-mono tracking-[0.2em] text-gold uppercase font-bold">Showroom Private Scheduler</span>
      </div>

      {!booked ? (
        <form onSubmit={handleBook} className="mt-3.5 space-y-3 font-sans">
          
          {/* Showroom location selector */}
          <div>
            <label className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">Select Showroom location</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded border border-white/10 bg-obsidian px-2.5 py-1.5 text-xs text-beige-warm focus:border-gold/35 focus:outline-none cursor-pointer"
            >
              <option className="bg-charcoal" value="Milano Showroom (Via Montenapoleone, 12)">Milano Showroom</option>
              <option className="bg-charcoal" value="Paris Atelier (Rue du Faubourg Saint-Honoré, 8)">Paris Atelier</option>
              <option className="bg-charcoal" value="Tokyo Fluids Tower (Aoyama, Minato-ku, 4F)">Tokyo Atelier</option>
            </select>
          </div>

          {/* Consultation Focus */}
          <div>
            <label className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">Consultation focus</label>
            <select
              value={consultation}
              onChange={(e) => setConsultation(e.target.value)}
              className="w-full rounded border border-white/10 bg-obsidian px-2.5 py-1.5 text-xs text-beige-warm focus:border-gold/35 focus:outline-none cursor-pointer"
            >
              <option className="bg-charcoal" value="Bespoke Couture Tailoring">Bespoke Couture Tailoring & Fitting</option>
              <option className="bg-charcoal" value="Sartorial Sizing Calibration">Sartorial Sizing Calibration</option>
              <option className="bg-charcoal" value="Exclusive lookbook textile review">Exclusive Fabric Sensory Preview</option>
            </select>
          </div>

          {/* Date & Time grids */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">Desired appointment date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min="2026-06-19"
                className="w-full rounded border border-white/10 bg-obsidian px-2 py-1 text-xs text-beige-warm focus:border-gold/35 focus:outline-none cursor-pointer font-mono"
              />
            </div>
            <div>
              <label className="block text-[8px] font-mono tracking-widest text-beige-warm/40 uppercase mb-1">Select Time slot</label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded border border-white/10 bg-obsidian px-2.5 py-1.5 text-xs text-beige-warm focus:border-gold/35 focus:outline-none cursor-pointer font-mono"
              >
                <option value="10:30">10:30 AM</option>
                <option value="13:30">01:30 PM</option>
                <option value="16:00">04:00 PM</option>
                <option value="18:30">06:30 PM</option>
              </select>
            </div>
          </div>

          {/* Client profile inputs */}
          <div className="space-y-2 border-t border-white/5 pt-2">
            <div className="relative">
              <User className="absolute left-2.5 top-2 h-3.5 w-3.5 text-beige-warm/30" />
              <input
                type="text"
                placeholder="Client Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-8.5 rounded border border-white/10 bg-obsidian/70 py-1.5 text-xs text-beige-warm placeholder-beige-warm/20 focus:border-gold/35 focus:outline-none"
              />
            </div>
            <div className="relative font-mono">
              <Mail className="absolute left-2.5 top-2.5 h-3 w-3 text-beige-warm/30" />
              <input
                type="email"
                placeholder="Email Contact Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-8.5 rounded border border-white/10 bg-obsidian/70 py-1.5 text-xs text-beige-warm placeholder-beige-warm/20 focus:border-gold/35 focus:outline-none"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-[9px] font-mono text-rose-400 mt-1">{errorMsg}</p>
          )}

          <button
            type="submit"
            className="w-full mt-2 bg-gold hover:bg-beige-warm text-obsidian text-[10px] uppercase tracking-widest font-bold py-2.5 rounded transition active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <Calendar className="h-3.5 w-3.5" />
            Reserve Private Consultation Slot
          </button>
        </form>
      ) : (
        <div className="mt-3.5 space-y-4">
          {/* Confirmed Passport receipt */}
          <div className="relative rounded-lg border-2 border-dashed border-gold/30 bg-gradient-to-br from-obsidian via-charcoal/80 to-obsidian p-4.5 text-center overflow-hidden">
            {/* Stamp logo motif */}
            <div className="absolute top-2 right-2 h-14 w-14 rounded-full border border-gold/15 flex items-center justify-center -rotate-12 select-none pointer-events-none">
              <span className="text-[7px] font-mono tracking-widest text-gold/30 font-bold uppercase leading-none text-center">NEBAS<br/>MILANO</span>
            </div>

            <span className="block text-[8px] font-mono tracking-widest text-gold uppercase mb-1">PRIVATE SALON ACCESS GRANTED</span>
            <span className="block text-xl font-serif font-light text-beige-warm uppercase">{fullName}</span>
            <span className="block text-[14px] font-mono text-gold-dim font-bold tracking-widest my-2 uppercase">{accessCode}</span>

            <div className="border-t border-white/5 pt-2.5 mt-2.5 text-left text-[9.5px] space-y-1 text-beige-warm/60">
              <div className="flex justify-between font-mono">
                <span>Location:</span>
                <span className="text-beige-warm text-right font-medium truncate max-w-[190px]">{city}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Category:</span>
                <span className="text-beige-warm font-medium">{consultation}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Scheduled:</span>
                <span className="text-beige-warm font-medium">{date} @ {timeSlot}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>Voucher Link:</span>
                <span className="text-gold font-bold">Emailed to {email}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 text-[8px] font-mono tracking-widest text-gold/80 bg-gold/10 px-2 py-1 rounded">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
              <span>ACCESS PERMIT COMPLETED BY SEATING DIRECTOR</span>
            </div>
          </div>

          <p className="text-[10px] text-beige-warm/40 text-center leading-relaxed font-mono">
            *A private tailoring coordinator will reach out directly to coordinate private transport and gate access configurations.
          </p>

          <button
            onClick={() => setBooked(false)}
            className="w-full border border-white/10 hover:border-gold/30 text-beige-warm/60 hover:text-beige-warm text-[8.5px] uppercase tracking-wider py-1.5 rounded transition cursor-pointer font-mono"
          >
            Schedule Another Fitting Focus
          </button>
        </div>
      )}
    </div>
  );
}
