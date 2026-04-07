import { motion } from 'motion/react';
import { Waves, Sparkles, Activity, ChartBarBig, FlaskConical, Infinity, ArrowRight, Send, MousePointer2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import React from 'react';

export default function Playground() {
  return (
    <div className="bg-[#020617] min-h-screen text-white overflow-x-hidden font-dm">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          {/* Header Section */}
          <div className="w-full text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/10"
            >
              <MousePointer2 size={16} className="text-blue-400" />
              <span className="text-xs uppercase tracking-widest font-bold">Interactive Demo</span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
            >
              Bubbly Particle <span className="text-blue-400">Trail</span>
            </motion.h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
              Experience the fluidity of our digital architecture. Move your cursor to disturb the serene field of medical data points.
            </p>
          </div>

          {/* Main Interactive Canvas (Simulated) */}
          <div className="relative w-full aspect-video md:aspect-[21/9] bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl flex items-center justify-center group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(102,126,234,0.1)_0%,transparent_70%)]"></div>
            
            {/* Simulated Particles */}
            <div className="absolute inset-0 pointer-events-none">
              <Particle top="25%" left="33%" size="w-4 h-4" color="bg-primary" blur="blur-[2px]" opacity="opacity-60" />
              <Particle top="50%" left="25%" size="w-3 h-3" color="bg-blue-300" blur="blur-[1px]" opacity="opacity-40" />
              <Particle top="33%" right="25%" size="w-5 h-5" color="bg-orange-200" blur="blur-[3px]" opacity="opacity-50" />
              <Particle bottom="25%" right="33%" size="w-2 h-2" color="bg-white" blur="blur-[1px]" opacity="opacity-70" />
            </div>

            <div className="z-10 text-center p-12 bg-black/40 backdrop-blur-2xl rounded-3xl border border-white/10 max-w-md transform transition-all group-hover:scale-95 duration-500">
              <Waves className="text-blue-300 mx-auto mb-6 animate-pulse" size={64} />
              <h3 className="text-white text-3xl font-bold mb-4">Move the mouse around</h3>
              <p className="text-slate-400 text-lg">Hover over this area to engage with the physics-aware sanctuary particles.</p>
            </div>

            {/* Floating Info Cards */}
            <FloatingCard 
              top="60px" 
              left="60px" 
              rotation="-rotate-3" 
              icon={<Sparkles className="text-primary" size={24} />}
              title="Kinetic Physics"
              description="Each particle responds to your proximity using a custom Verlet integration model, simulating natural fluidity found in organic systems."
            />
            <FloatingCard 
              bottom="60px" 
              right="60px" 
              rotation="rotate-2" 
              icon={<Activity className="text-blue-300" size={24} />}
              title="Data Visualization"
              description="This demo visualizes how real-time patient data streams can be transformed into a calming, interactive environment for focused clinical review."
            />
          </div>

          {/* Detailed Physics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-24">
            <PhysicsCard 
              icon={<ChartBarBig className="text-primary" size={32} />}
              title="Bubbly Interaction"
              description="The interface uses bubble-collision logic to ensure elements never feel crowded, maintaining the spacious negative space essential to our brand."
            />
            <PhysicsCard 
              icon={<FlaskConical className="text-orange-300" size={32} />}
              title="Fluid Motion"
              description="Experience the seamless transition between states. Our physics engine calculates momentum to provide a tactile sense of weight and intention."
              className="md:translate-y-12"
            />
            <PhysicsCard 
              icon={<Infinity className="text-blue-300" size={32} />}
              title="Atmospheric Depth"
              description="Layers react to the cursor's Z-position, creating a 3D parallax effect that turns a flat digital screen into a physical sanctuary pavilion."
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function Particle({ top, left, right, bottom, size, color, blur, opacity }: any) {
  return (
    <div 
      className={cn("absolute rounded-full", size, color, blur, opacity)} 
      style={{ top, left, right, bottom }}
    />
  );
}

function FloatingCard({ top, left, right, bottom, rotation, icon, title, description }: any) {
  return (
    <div 
      className={cn("absolute hidden xl:block w-80 bg-white/5 backdrop-blur-3xl p-8 rounded-3xl border border-white/10 shadow-2xl transform transition-all duration-700 hover:rotate-0 hover:scale-105", rotation)}
      style={{ top, left, right, bottom }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-white/10 p-2 rounded-xl">{icon}</div>
        <h4 className="text-white font-bold text-lg">{title}</h4>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function PhysicsCard({ icon, title, description, className }: any) {
  return (
    <div className={cn("bg-white/5 backdrop-blur-2xl p-12 rounded-[2.5rem] border border-white/5 flex flex-col h-full hover:bg-white/10 transition-all duration-500", className)}>
      <div className="bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-10">
        {icon}
      </div>
      <h3 className="text-white text-2xl font-bold mb-6">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-light text-lg">{description}</p>
    </div>
  );
}
