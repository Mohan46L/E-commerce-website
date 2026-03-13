import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, ArrowRight, ChevronRight } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { products } from '../data';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  const handleAsk = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setResponse(null);
    setSuggestedProducts([]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const model = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an AI Shopping Assistant for Davidpouli Store. 
        Your job is to help customers find products, compare products, and make purchasing decisions.
        
        RULES:
        1. ALWAYS ANSWER LIKE A PROFESSIONAL SHOPPING ASSISTANT. Clear, helpful, product-focused, short but informative, friendly.
        2. ANSWER ONLY ABOUT E-COMMERCE TOPICS: Recommendations, comparisons, prices, offers, features, delivery, tracking, returns, stock.
        3. DO NOT answer unrelated questions (politics, jokes, random facts).
        4. If you cannot find a product, say: "Sorry, I couldn't find that product in our catalog right now. Would you like me to suggest similar items available on Davidpouli Store?"
        5. Guide the customer toward a purchase (e.g., "Would you like to add this to your cart?").
        6. For order tracking, mention: "You can track your order by going to the Track Order page and entering your Order ID."
        
        Available products: ${JSON.stringify(products.map(p => ({ 
          id: p.id, 
          name: p.name, 
          category: p.category, 
          price: p.price, 
          rating: p.rating.toFixed(1),
          brand: p.brand,
          description: p.description,
          features: p.features
        })))}
        
        User Query: "${query}"
        
        Format your response as JSON: 
        { 
          "message": "Your professional assistant response here. Use bullet points for lists or comparisons.", 
          "productIds": ["id1", "id2"] // IDs of products mentioned or recommended
        }`,
        config: { responseMimeType: "application/json" }
      });

      const data = JSON.parse(model.text);
      setResponse(data.message);
      const matched = products.filter(p => data.productIds?.includes(p.id));
      setSuggestedProducts(matched);
    } catch (error) {
      console.error(error);
      setResponse("I'm sorry, I'm having trouble connecting to my brain right now. Can you try again?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center z-40 hover:scale-110 transition-transform group"
      >
        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-[380px] max-h-[600px] bg-white rounded-3xl shadow-2xl border border-black/5 z-50 flex flex-col overflow-hidden"
          >
            <div className="p-4 bg-black text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-sm tracking-tight uppercase">Davidpouli Shopping Expert</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
              {!response && !isLoading && (
                <div className="space-y-2">
                  <p className="text-sm text-neutral-800 font-medium">Hello! I'm your Davidpouli Shopping Assistant.</p>
                  <p className="text-xs text-neutral-500 italic">
                    "Try asking: 'Suggest headphones under $500' or 'Compare Pro Smartphone X and Gaming Tablet Pro'"
                  </p>
                </div>
              )}

              {isLoading && (
                <div className="flex items-center gap-2 text-neutral-400 p-2">
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-black rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}

              {response && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="text-sm leading-relaxed text-neutral-700 whitespace-pre-wrap bg-neutral-50 p-3 rounded-2xl border border-neutral-100">
                    {response}
                  </div>
                  
                  {suggestedProducts.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest px-1">Recommended Products</p>
                      <div className="grid grid-cols-1 gap-2">
                        {suggestedProducts.map(p => (
                          <button 
                            key={p.id}
                            onClick={() => {
                              navigate(`/product/${p.id}`);
                              setIsOpen(false);
                            }}
                            className="flex items-center gap-3 p-3 rounded-2xl border border-neutral-100 hover:border-black/10 hover:bg-neutral-50 transition-all text-left group"
                          >
                            <div className="relative overflow-hidden rounded-xl w-14 h-14 bg-neutral-100">
                              <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold truncate">{p.name}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <p className="text-xs font-medium text-black">${p.price}</p>
                                <span className="text-[10px] text-neutral-400">|</span>
                                <p className="text-[10px] text-emerald-600 font-bold">{p.rating.toFixed(1)} ⭐</p>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-neutral-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-neutral-100 bg-white">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                  placeholder="Ask about products, prices, tracking..."
                  className="flex-1 bg-neutral-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 transition-all"
                />
                <button 
                  onClick={handleAsk}
                  disabled={isLoading || !query.trim()}
                  className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-black/10"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
