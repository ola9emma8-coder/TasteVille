import { ForkKnife, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "react-toastify";

export default function Navbar(){
    const [open, setOpen] = useState<boolean>(false);

    const pages = [
        { text: "Home" },
        { text: "About Us" },
        {icon: ChevronDown, text: "Pages" },
        { text: "Specials" },
        { text: "Reservations" },
    ];

    const scrollToContact = () => {
        setOpen(false);
        const section = document.getElementById("contact")
        section?.scrollIntoView({ behavior: "smooth" })
    }

    const scrolls = [
        {scroll: "scrollToTop", id: "top"}, {scroll: "scrollToAbout", id: "about"},
        {scroll: "scrollToPages"}, {scroll: "scrollToFlavor", id: "flavor"},
        {scroll: "scrollToReservations", id: "contact"}
    ];

    const scrolling = (id: string) => {
        setOpen(false);
        if(!id){
         toast.error("Please check back later");
         return;
        }
        if(id === "top"){
         window.scrollTo({ top: 0, behavior: "smooth" });
         return;
        }
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }

    const links = pages.map((page, index) => {
        const Icon = page.icon
        return(
            <a key={index} href="/"
            onClick={(e) => {e.preventDefault(); scrolling(scrolls[index]?.id || "")}}
            className="flex items-center gap-1 text-sm text-[#2a0403] py-3 lg:py-0">
                {page.text}
                {Icon && <Icon className="text-[#2a0403] w-4 h-4" />}
            </a>
        )
    });

    return(
        <nav className="relative z-50 bg-[#fff5df] w-full">
            <div className="h-20 flex justify-between lg:justify-around items-center gap-4 px-5 md:px-10">
                <h1 className="text-[#2a0403] font-light text-xl flex items-center gap-1">
                    <ForkKnife className="w-4 h-4 fill-[#2a0403]" />
                    TasteVille
                </h1>

                <div className="hidden lg:flex flex-row gap-7">{links}</div>

                <button type="button" onClick={scrollToContact}
                className="hidden lg:block w-20 h-11 bg-[#bd3c2a] rounded-lg text-white text-center text-sm cursor-pointer">
                    Contact
                </button>

                <button type="button" onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
                className="lg:hidden p-2 text-[#2a0403] cursor-pointer">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.span key={open ? "close" : "menu"} className="block"
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.15 }}>
                            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </motion.span>
                    </AnimatePresence>
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="lg:hidden absolute top-full left-0 w-full overflow-hidden bg-[#fff5df] shadow-lg">
                        <div className="flex flex-col px-5 md:px-10 pb-5">
                            {links}
                            <button type="button" onClick={scrollToContact}
                            className="w-full h-11 mt-2 bg-[#bd3c2a] rounded-lg text-white text-sm cursor-pointer">
                                Contact
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    )
}