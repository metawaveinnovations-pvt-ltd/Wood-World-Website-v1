import { Instagram, Star, Layers, MapPin } from "lucide-react";

export default function SocialFeed() {
  const posts = [
    {
      id: "post-1",
      handle: "@ArchDigest_Premium",
      location: "F-7 Estate, Islamabad",
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
      quote: "Our custom 11ft Indian Sheesham table arrived perfectly cured. Exquisite biological woodgrain.",
      timberUsed: "Indian Sheesham Core"
    },
    {
      id: "post-2",
      handle: "@SymmetryDesigns",
      location: "Clifton Waterfront Penthouse, Karachi",
      image: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80",
      quote: "The contrast between the dark American Walnut frame and the ivory bouclé headboard is sublime.",
      timberUsed: "American Black Walnut Core"
    },
    {
      id: "post-3",
      handle: "@BespokeEsthetics_Intl",
      location: "Luxury Apartment Suite, Dubai Marina",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
      quote: "The desiccation standard of < 8.2% moisture is visible in the physical durability. No twisting whatsoever.",
      timberUsed: "Seasoned Teak Core"
    }
  ];

  return (
    <section className="py-24 bg-editorial-bg border-b border-editorial-text/15 block relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center space-y-4 mb-20 max-w-3xl mx-auto">
          <span className="text-xs tracking-[0.35em] text-editorial-accent uppercase font-bold block flex items-center justify-center gap-1.5 animate-fade-in">
            <Instagram className="w-4 h-4 text-editorial-accent" /> The Global Curator Feed
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-editorial-text tracking-tight">
            Wood World in <i className="font-bold">Living Spaces</i>
          </h2>
          <p className="text-editorial-muted text-xs sm:text-sm font-light leading-relaxed">
            Witness how our custom designs thrive globally. Over 2,400 upscale homes curated with seasoned cores to survive intense climates.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-editorial-stone/30 border border-editorial-text/10 hover:border-editorial-text shadow-none transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-editorial-text/5">
                <img
                  src={post.image}
                  alt={post.handle}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 brightness-[0.96] contrast-[0.98] transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Specific overlay for design feel */}
                <div className="absolute top-4 left-4 bg-[#1A1A1A] px-3 py-1 text-[8px] sm:text-[9px] uppercase tracking-wider text-white font-bold">
                  VERIFIED DESIGN TAG
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center border-b border-editorial-text/10 pb-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-serif font-extrabold text-editorial-text">{post.handle}</span>
                    <span className="text-[9px] text-editorial-muted flex items-center gap-1 font-medium mt-0.5">
                      <MapPin className="w-3 h-3 text-editorial-accent" /> {post.location}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono bg-editorial-gray px-2.5 py-1 text-editorial-accent font-bold">
                    {post.timberUsed.split(" ")[1] || "Solid Spec"}
                  </span>
                </div>

                <p className="text-xs text-editorial-text/85 italic leading-relaxed font-light">
                  &ldquo;{post.quote}&rdquo;
                </p>

                <div className="flex items-center gap-1 text-editorial-accent pt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-editorial-accent text-editorial-accent" />
                  ))}
                  <span className="text-[10px] text-editorial-muted font-medium font-mono pl-1.5 pt-0.5">
                    Verified Purchase Spec
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
