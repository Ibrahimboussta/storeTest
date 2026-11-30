import Image from 'next/image';
import Link from 'next/link';
import { Leaf, Sparkles, Truck, ShieldCheck, Quote, Camera, Heart } from 'lucide-react';
import { getFeaturedProducts } from '@/lib/supabase/queries';
import { ProductCard } from '@/components/features/ProductCard';

const testimonials = [
  {
    id: 1,
    author: "Sara M.",
    role: "Cliente satisfaite",
    content: "J'adore mon nouveau sac ! Il est encore plus beau en réalité. La finition et le style sont magnifiques.",
  },
  {
    id: 2,
    author: "Salma B.",
    role: "Cliente satisfaite",
    content: "Très belle expérience ! Le sac correspond parfaitement aux photos. Je recommande vivement.",
  },
  {
    id: 3,
    author: "Nour E.",
    role: "Cliente satisfaite",
    content: "Un sac élégant et pratique, parfait pour mes sorties. La livraison était rapide et la commande très simple.",
  }
];

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <main className="pt-18"> 
      {/* Featured Products */}
      <section className="py-20 px-5 md:px-16 bg-ivory">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-label-md text-sm text-burgundy tracking-widest uppercase mb-2 block">
                Le Grand Classique
              </span>
              <h2 className="font-headline-lg text-3xl font-semibold text-on-surface">Produits Vedettes</h2>
            </div>
            <Link
              href="/products"
              className="text-burgundy font-label-md text-sm uppercase tracking-widest border-b border-primary hover:opacity-70 transition-all"
            >
              Voir tout le catalogue
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.sort((a, b) => a.price - b.price).slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} layout="home" />
            ))}
          </div>
        </div>
      </section>

  

     
      {/* Why Panel */}
      <section className="py-20 px-5 md:px-16 bg-surface-container">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="flex flex-col items-center text-center p-8 bg-ivoryest rounded-xl">
              <div className="w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy mb-6">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="font-headline-md text-xl font-semibold mb-4">
                Style & Élégance
              </h4>
              <p className="font-body-md text-on-surface-variant">
                Des sacs soigneusement sélectionnés pour sublimer votre style en toute occasion.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-ivoryest rounded-xl">
              <div className="w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy mb-6">
                <Heart className="w-8 h-8" />
              </div>
              <h4 className="font-headline-md text-xl font-semibold mb-4">
                Sélection Exclusive
              </h4>
              <p className="font-body-md text-on-surface-variant">
                Des modèles tendance et intemporels pour accompagner chaque moment de votre vie.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-ivoryest rounded-xl">
              <div className="w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy mb-6">
                <Truck className="w-8 h-8" />
              </div>
              <h4 className="font-headline-md text-xl font-semibold mb-4">
                Livraison Partout au Maroc
              </h4>
              <p className="font-body-md text-on-surface-variant">
                Recevez vos sacs directement chez vous, où que vous soyez au Maroc.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-ivoryest rounded-xl">
              <div className="w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center text-burgundy mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="font-headline-md text-xl font-semibold mb-4">
                Achat en Toute Confiance
              </h4>
              <p className="font-body-md text-on-surface-variant">
                Commandez facilement et profitez d'une expérience d'achat simple et sécurisée.
              </p>
            </div>

          </div>
        </div>
      </section>


     
    {/* Testimonials */}
    <section className="py-20 px-5 md:px-16 overflow-hidden">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="font-label-md text-sm text-burgundy tracking-widest uppercase mb-4 block">
            Avis Clientes
          </span>
          <h2 className="font-headline-lg text-3xl font-semibold text-on-surface">
            Elles adorent leur nouveau sac
          </h2>
          <p className="font-body-md text-on-surface-variant mt-4">
            Découvrez ce que nos clientes pensent de leur expérience shopping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testi, i) => (
            <div
              key={testi.id}
              className={`p-10 bg-white border border-outline/5 rounded-3xl shadow-[0_20px_40px_rgba(112,90,76,0.02)] italic relative ${
                i === 2 ? 'lg:col-span-1 md:col-span-2' : ''
              }`}
            >
              <Quote className="w-16 h-16 text-burgundy/10 absolute -top-4 -left-2 rotate-180" />

              <p className="font-body-lg text-lg text-on-surface mb-8 relative z-10">
                {testi.content}
              </p>

              <div className="flex items-center gap-4">
                <div>
                  <h5 className="font-headline-md text-sm font-semibold mb-0.5">
                    {testi.author}
                  </h5>
                  <p className="text-on-surface-variant font-caption text-xs">
                    {testi.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </main>
  );
}
