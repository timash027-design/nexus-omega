import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function OmegaSkillMarketplace() {
    const skills = ['Financial Analysis', 'Supply Optimization', 'Forecasting', 'Code Generation'];
    return (
        <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
                <ShoppingBag className="text-amber-400" size={16}/> Omega Skill Marketplace™
            </h3>
            <div className='grid grid-cols-2 gap-2'>
                {skills.map(s => (
                    <button key={s} className='bg-zinc-900 border border-zinc-800 p-2 text-[10px] text-zinc-400 rounded hover:bg-zinc-800'>
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
}
