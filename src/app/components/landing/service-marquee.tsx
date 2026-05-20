'use client'

import { PlaneTakeoff, Hotel, Car, MapPin, Crown, UserCheck, ShoppingBag, Utensils, ArrowRightLeft, ClipboardCheck, TrainFront, CircleDot } from 'lucide-react'

const items = [
  { icon: PlaneTakeoff, text: 'Infos Vols' },
  { icon: Hotel, text: 'Réservation Hôtel' },
  { icon: Car, text: 'Location de Voiture' },
  { icon: MapPin, text: 'Tourisme' },
  { icon: Crown, text: 'Salon VIP' },
  { icon: UserCheck, text: 'Accueil VIP' },
  { icon: ShoppingBag, text: 'Duty Free Shop' },
  { icon: Utensils, text: 'Restauration' },
  { icon: ArrowRightLeft, text: 'Transfert Aéroport' },
  { icon: ClipboardCheck, text: 'Checking' },
  { icon: TrainFront, text: 'Horaires Bus & Train' },
  { icon: CircleDot, text: 'Réservez un Taxi' },
]

export default function ServiceMarquee() {
  return (
    <div className="bg-slate-900 border-y border-slate-800 py-4 overflow-hidden">
      {/* Gradient masks for smooth fade edges */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-900 to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee-forward whitespace-nowrap">
          {/* Duplicate for seamless loop */}
          {[...items, ...items, ...items, ...items].map((item, i) => (
            <div
              key={`${item.text}-${i}`}
              className="flex items-center gap-2 mx-5 flex-shrink-0"
            >
              <item.icon className="w-4 h-4 text-blue-400 flex-shrink-0" />
              <span className="text-sm text-slate-300 font-medium">{item.text}</span>
              <span className="text-slate-600 mx-1">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
