import React from 'react';
import ImageProcessor from './components/ImageProcessor';
import { motion } from 'motion/react';
import { Sparkles, Zap, BarChart3, Layers, Github, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#1a1a1a] font-sans selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Sparkles className="w-5 h-5" />
            </div>
            VisionCraft
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#lab" className="hover:text-primary transition-colors">The Lab</a>
            <a href="#docs" className="hover:text-primary transition-colors">Documentation</a>
          </div>
          <Button variant="outline" size="sm" className="gap-2">
            <Github className="w-4 h-4" />
            Source
          </Button>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <Zap className="w-3 h-3" />
                Powered by OpenCV.js
              </div>
              <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-[0.9]">
                Elevate Your <span className="text-primary">Visuals</span> with Precision.
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                Implement professional image quality enhancement techniques directly in your browser. 
                From contrast stretching to histogram equalization.
              </p>
              <div className="flex items-center gap-4">
                <Button size="lg" className="h-14 px-8 text-lg gap-2" onClick={() => document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })}>
                  Launch Lab <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="lg" className="h-14 px-8 text-lg">
                  Learn More
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vision/1000/1000')] bg-cover bg-center opacity-40 mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700" />
                <div className="relative h-full border-2 border-dashed border-primary/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <div className="text-center space-y-2">
                    <BarChart3 className="w-12 h-12 mx-auto text-primary animate-pulse" />
                    <p className="font-mono text-xs uppercase tracking-widest text-primary/60">Real-time Analysis</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="max-w-7xl mx-auto px-6 mb-32">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Enhancement Techniques</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our lab implements core computer vision algorithms for improving image quality and scannability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Contrast", 
                desc: "Expand the dynamic range of intensity levels for sharper details.",
                icon: <Layers className="w-6 h-6" />
              },
              { 
                title: "Brightness", 
                desc: "Adjust the overall luminance to reveal hidden details in shadows.",
                icon: <Sparkles className="w-6 h-6" />
              },
              { 
                title: "Histogram", 
                desc: "Visualize the distribution of pixel intensities for deep analysis.",
                icon: <BarChart3 className="w-6 h-6" />
              },
              { 
                title: "Equalization", 
                desc: "Automatically balance intensities for optimal global contrast.",
                icon: <Zap className="w-6 h-6" />
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* The Lab Section */}
        <section id="lab" className="bg-white py-24 border-y border-black/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">The Enhancement Lab</h2>
              <p className="text-muted-foreground">Upload your image and apply transformations in real-time.</p>
            </div>
            <ImageProcessor />
          </div>
        </section>
      </main>

        {/* Documentation / Code Section */}
        <section id="docs" className="max-w-4xl mx-auto px-6 mb-32">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">Python Implementation</h2>
              <p className="text-muted-foreground">How to implement these techniques using OpenCV in Python.</p>
            </div>
            
            <div className="rounded-2xl bg-[#1e1e1e] p-6 shadow-2xl overflow-hidden border border-white/10">
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-white/40 font-mono ml-2">enhancement.py</span>
              </div>
              <pre className="text-sm font-mono text-blue-300 overflow-x-auto">
                <code>{`import cv2
import numpy as np

# 1. Load Image
img = cv2.imread('input.jpg')

# 2. Contrast & Brightness
# alpha: Contrast [1.0-3.0], beta: Brightness [0-100]
enhanced = cv2.convertScaleAbs(img, alpha=1.5, beta=30)

# 3. Histogram Equalization
# Convert to YUV to equalize only the luminance channel
img_yuv = cv2.cvtColor(enhanced, cv2.COLOR_BGR2YUV)
img_yuv[:,:,0] = cv2.equalizeHist(img_yuv[:,:,0])
result = cv2.cvtColor(img_yuv, cv2.COLOR_YUV2BGR)

# 4. Save Result
cv2.imwrite('output.jpg', result)`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Footer */}
      <footer className="py-12 border-t border-black/5 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold opacity-50">
            <Sparkles className="w-4 h-4" />
            VisionCraft
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 VisionCraft Lab. Built with React & OpenCV.js
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
