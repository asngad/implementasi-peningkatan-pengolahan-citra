import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Upload, Image as ImageIcon, RotateCcw, BarChart3, Wand2, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';

declare global {
  interface Window {
    cv: any;
  }
}

export default function ImageProcessor() {
  const [image, setImage] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(1);
  const [isEqualized, setIsEqualized] = useState(false);
  const [histogramData, setHistogramData] = useState<{ name: number; value: number }[]>([]);
  const [isCvLoaded, setIsCvLoaded] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalCanvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkCv = setInterval(() => {
      if (window.cv && window.cv.Mat) {
        setIsCvLoaded(true);
        clearInterval(checkCv);
      }
    }, 100);
    return () => clearInterval(checkCv);
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        resetSettings();
      };
      reader.readAsDataURL(file);
    }
  };

  const resetSettings = () => {
    setBrightness(0);
    setContrast(1);
    setIsEqualized(false);
  };

  useEffect(() => {
    if (image && isCvLoaded) {
      processImage();
    }
  }, [image, brightness, contrast, isEqualized, isCvLoaded]);

  const processImage = () => {
    if (!window.cv || !image) return;

    const img = new Image();
    img.onload = () => {
      const cv = window.cv;
      
      // Setup original canvas
      const originalCanvas = originalCanvasRef.current;
      if (originalCanvas) {
        originalCanvas.width = img.width;
        originalCanvas.height = img.height;
        const ctx = originalCanvas.getContext('2d');
        ctx?.drawImage(img, 0, 0);
      }

      // Process with OpenCV
      let src = cv.imread(img);
      let dst = new cv.Mat();

      // Apply Contrast and Brightness
      // dst = src * contrast + brightness
      src.convertTo(dst, -1, contrast, brightness);

      // Apply Histogram Equalization if requested
      if (isEqualized) {
        let gray = new cv.Mat();
        cv.cvtColor(dst, gray, cv.COLOR_RGBA2GRAY);
        cv.equalizeHist(gray, gray);
        // Convert back to RGBA for display
        cv.cvtColor(gray, dst, cv.COLOR_GRAY2RGBA);
        gray.delete();
      }

      // Show result
      cv.imshow(canvasRef.current, dst);

      // Calculate Histogram
      calculateHistogram(dst);

      src.delete();
      dst.delete();
    };
    img.src = image;
  };

  const calculateHistogram = (mat: any) => {
    const cv = window.cv;
    let gray = new cv.Mat();
    cv.cvtColor(mat, gray, cv.COLOR_RGBA2GRAY);
    
    let srcVec = new cv.MatVector();
    srcVec.push_back(gray);
    let accumulate = false;
    let channels = [0];
    let histSize = [256];
    let ranges = [0, 256];
    let hist = new cv.Mat();
    let mask = new cv.Mat();

    cv.calcHist(srcVec, channels, mask, hist, histSize, ranges, accumulate);

    const data = [];
    for (let i = 0; i < 256; i++) {
      data.push({
        name: i,
        value: hist.data32F[i]
      });
    }

    setHistogramData(data);

    gray.delete();
    srcVec.delete();
    hist.delete();
    mask.delete();
  };

  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'enhanced-image.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4 space-y-8">
      {!isCvLoaded && (
        <div className="flex items-center justify-center p-8 bg-muted rounded-lg animate-pulse">
          <p className="text-sm font-medium">Loading OpenCV.js Engine...</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls Panel */}
        <Card className="lg:col-span-1 border-none shadow-xl bg-white/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-primary" />
              Enhancement Tools
            </CardTitle>
            <CardDescription>Adjust image parameters in real-time</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Brightness</Label>
                <span className="text-xs font-mono bg-muted px-2 py-1 rounded">{brightness}</span>
              </div>
              <Slider 
                value={[brightness]} 
                min={-100} 
                max={100} 
                step={1} 
                onValueChange={(v) => setBrightness(v[0])}
                disabled={!image}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label>Contrast</Label>
                <span className="text-xs font-mono bg-muted px-2 py-1 rounded">{contrast.toFixed(1)}x</span>
              </div>
              <Slider 
                value={[contrast]} 
                min={0} 
                max={3} 
                step={0.1} 
                onValueChange={(v) => setContrast(v[0])}
                disabled={!image}
              />
            </div>

            <div className="pt-4 space-y-3">
              <Button 
                variant={isEqualized ? "default" : "outline"} 
                className="w-full justify-start gap-2"
                onClick={() => setIsEqualized(!isEqualized)}
                disabled={!image}
              >
                <BarChart3 className="w-4 h-4" />
                Histogram Equalization
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={resetSettings}
                disabled={!image}
              >
                <RotateCcw className="w-4 h-4" />
                Reset All
              </Button>
            </div>

            <div className="pt-6 border-t">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
              <Button 
                className="w-full gap-2 h-12 text-lg" 
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-5 h-5" />
                Upload Image
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Panel */}
        <div className="lg:col-span-2 space-y-6">
          <Tabs defaultValue="preview" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="preview">Enhanced Preview</TabsTrigger>
              <TabsTrigger value="histogram">Histogram Analysis</TabsTrigger>
            </TabsList>
            
            <TabsContent value="preview" className="mt-4">
              <Card className="overflow-hidden border-none shadow-2xl bg-black/5">
                <CardContent className="p-0 flex flex-col items-center justify-center min-h-[400px] relative group">
                  {!image ? (
                    <div className="flex flex-col items-center gap-4 text-muted-foreground">
                      <ImageIcon className="w-16 h-16 opacity-20" />
                      <p>No image uploaded yet</p>
                    </div>
                  ) : (
                    <>
                      <canvas ref={canvasRef} className="max-w-full h-auto shadow-lg" />
                      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button size="sm" onClick={downloadImage} className="gap-2">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="histogram" className="mt-4">
              <Card className="border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Intensity Distribution</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  {histogramData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={histogramData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                        <XAxis dataKey="name" hide />
                        <YAxis hide />
                        <Tooltip 
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="bg-white p-2 border rounded shadow-sm text-xs">
                                  <p className="font-bold">Level: {payload[0].payload.name}</p>
                                  <p>Count: {Math.round(payload[0].value as number)}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="value" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      Upload an image to see analysis
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Original Hidden Canvas for processing */}
          <canvas ref={originalCanvasRef} className="hidden" />
        </div>
      </div>
    </div>
  );
}
