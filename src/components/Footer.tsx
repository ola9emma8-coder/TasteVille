import { motion } from "motion/react";
import { Map, Mail, Phone } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useState } from "react";
import type { FormEvent } from "react";
import type { IconType } from "react-icons";
import { toast } from "react-toastify";
import emailjs from "@emailjs/browser";

type Locations = {
    icon: IconType,
    text: string
}

type Times = {
    day: string,
    time: string,
}

const locations: Locations[] = [
    { icon: Map, text: "4517 Willowbrook Street \nManchester, Kentucky 39495" },
    { icon: Mail, text: "hello@example.com" },
    { icon: Phone, text: "01245678966" }
];

const links: string[] = ["Home", "Our Story", "Menu", "Journal", "Contact Us"];

const times: Times[] = [
    { day: "WeekDays", time: "10:00AM - 12:00PM" },
    { day: "Weekends", time: "10:00AM - 11:00PM" }
];

const icons: IconType[] = [FaFacebook, FaTwitter, FaInstagram, FaLinkedin];

const headingClass = "text-white font-bold text-xl whitespace-pre-line";

const slideIn = (index: number) => ({
    initial: { opacity: 0, x: -40 },
    whileInView: { opacity: 1, x: 0 },
    transition: { duration: 0.5, ease: "easeInOut" as const, delay: index * 0.2 },
    viewport: { amount: 0.5, once: true },
});

export default function Footer(){
    const [email, setEmail] = useState<string>("");
    const [sending, setSending] = useState<boolean>(false);

    const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSending(true);
        try {
            await emailjs.send(
                "service_kbenwm6",
                "template_gp6zf6s",
                {
                    name: "friend",
                    email,
                    brand_name: "TasteVille",
                    unsubscribe_url: "mailto:hello@example.com?subject=Unsubscribe",
                },
                "UIDkgXYm_hcRtdHcf"
            );
            toast.success("Email sent successfully, please check your inbox");
            setEmail("");
        } catch (error) {
            console.log(error);
            toast.error("We couldn't subscribe you. Please try again.");
        } finally {
            setSending(false);
        }
    };

    return(
        <div className="flex flex-col bg-[#2a0403] w-full pt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 px-6 md:px-10 lg:px-20 pt-6 lg:pt-10">
                <div className="flex flex-col gap-4">
                    <motion.h2 {...slideIn(0)} className={headingClass}>{"Creating Flavor in\nEvery Bite"}</motion.h2>
                    {locations.map((location, index) => (
                        <motion.div {...slideIn(index)} key={index} className="flex items-start gap-2">
                            <location.icon className="w-3 h-3 mt-1 shrink-0 text-white" />
                            <p className="text-white text-sm whitespace-pre-line">{location.text}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-col gap-2">
                    <motion.h2 {...slideIn(1)} className={`${headingClass} mb-2`}>Useful Links</motion.h2>
                    {links.map((link, index) => (
                        <motion.a {...slideIn(index)} key={index} href="/" className="text-white text-sm w-fit">{link}</motion.a>
                    ))}
                </div>

                <div className="flex flex-col gap-4">
                    <motion.h2 {...slideIn(2)} className={headingClass}>Opening Hours</motion.h2>
                    {times.map((time, index) => (
                        <motion.div {...slideIn(index)} key={index} className="flex flex-col gap-2">
                            <h3 className="text-white font-bold">{time.day}</h3>
                            <span className="text-white text-sm">{time.time}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-col gap-3">
                    <motion.h2 {...slideIn(3)} className={headingClass}>Join Our Newsletter</motion.h2>
                    <p className="text-sm text-white tracking-tighter">
                        Get insider updates, chef specials, and seasonal menu highlights delivered to your inbox.
                    </p>
                    <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                        <input value={email} onChange={(e) => setEmail(e.target.value)}
                            type="email" required placeholder="Enter your mail" aria-label="Email address"
                            className="w-full border border-white px-4 py-2.5 rounded-lg text-sm text-white
                            placeholder:text-white focus:placeholder:opacity-0
                            placeholder:transition-opacity placeholder:duration-700" />
                        <button type="submit" disabled={sending}
                            className="w-full rounded-lg bg-white text-[#2a0403] font-bold text-sm py-2.5
                            cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                            {sending ? "Subscribing..." : "Subscribe"}
                        </button>
                    </form>

                    <div className="flex flex-row gap-2">
                        {icons.map((Icon, index) => (
                            <motion.div {...slideIn(index)} key={index} className="rounded-full px-2.5 py-2 bg-white/5">
                                <Icon className="fill-white w-3.5 h-3.5" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <hr className="border-white/10 mx-6 md:mx-10 lg:mx-20 mt-12 mb-5" />

            <footer className="text-white text-sm tracking-tight text-center px-6 pb-5">
                Copyright &copy; Taste Ville All Right Reserved.
            </footer>
        </div>
    )
}