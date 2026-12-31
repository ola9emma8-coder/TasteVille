import image from "../assets/TasteVille.jpeg";


export default function Herosection(){

   const buttons = [
    { text: "Reserve a Table", style: "bg-[#bd3c2a] w-full sm:w-40 h-12 text-white hover:bg-[#a33322]"},
    { text: "View Menu", style: "bg-white/20 backdrop-blur-xs w-full sm:w-30 h-12 text-white border border-white"},
   ];

    const scrolls = [
      {scroll: "scrollToReservations", id: "contact"},
      {scroll: "scrollToMenu", id: "menu"}
    ];

    const scrolling = (id: string) => {
      const sections = document.getElementById(id);
      sections?.scrollIntoView({ behavior: "smooth" })
    }

    return(
        <section className="relative w-full min-h-125 flex items-end">
           <img src={image} className="object-cover absolute inset-0 h-full w-full"
           alt="restaurant" />
           <div className="absolute inset-0 bg-black/60" />

           <div className="relative flex flex-col gap-5 w-full px-5 md:px-10 lg:px-20 pt-32 pb-12 md:pb-16">

             <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl max-w-2xl">
                Crafting Delicious Moments Every Day
             </h1>
             <p className="text-white text-sm md:text-base tracking-tight max-w-xl">
                Discover a dining experience crafted with passion. From signature dishes to warm
                hospitality, we serve moments you'll remember.
             </p>

             <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                {buttons.map((button, index) => (
                    <button type="button" key={index} onClick={() => scrolling(scrolls[index].id)}
                    className={`rounded-lg ${button.style} text-center
                    cursor-pointer transition duration-300`}>
                        {button.text}
                    </button>
                ))}
             </div>
           </div>
        </section>
    )
}