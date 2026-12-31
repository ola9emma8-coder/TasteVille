import emailjs from "@emailjs/browser";
import { Mail, Map, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase.ts";
import { toast } from "react-toastify";

export default function Contact(){
    const locations = [
        { icon: Map, text: "4517 Willowbrook Street \nManchester, Kentucky 39495" },
        { icon: Mail, text: "hello@example.com" },
        { icon: Phone, text: "01245678966" }
    ];

    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [phoneno, setPhoneNo] = useState<string>("");
    const [location, setLocation] = useState<string>("");
    const [date, setDate] = useState<string>("");
    const [time, setTime] = useState<string>("");
    const [guests, setGuests] = useState<string>("");
    const [note, setNote] = useState<string>("");


    const inputs = [
        { label: "Full Name", value: name, setter: setName,
          placeholder: "Your Name", type: "text", style: "py-2" },

        { label: "Email Address", value: email, setter: setEmail,
          placeholder: "Your Email", type: "email", style: "py-2" },

        { label: "Phone Number", value: phoneno, setter: setPhoneNo,
          placeholder: "Phone Number", type: "tel", style: "py-2" },

        { label: "Location", value: location, setter: setLocation, placeholder: "Enter Location...",
          type: "text", style: "py-2" },

        { label: "Pick a Date", value: date, setter: setDate, placeholder: "Pick a Date...",
          type: "date", style: "py-2" },

        { label: "Time", value: time, setter: setTime, placeholder: "Select a Time...",
          type: "time", style: "py-2" },

        { label: "Number of Guests", value: guests, setter: setGuests, placeholder: "Number of Guests...",
          type: "number", style: "py-2", span: "sm:col-span-2" },

        { label: "Add a Note", value: note, setter: setNote, placeholder: "Any special request?",
          type: "text", style: "py-9", span: "sm:col-span-2" },
    ]

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
       e.preventDefault();
       console.log("Form submiited");
      try {
        if(!name || !email ||!phoneno || !location || !date || !time || !guests){
         toast.error("Please fill in all details")
         return;
        }
        console.log('saving to firebase')
        await addDoc(collection(db, "contacts"), {
         name, email, phoneno, location, date, time, guests: Number(guests), note,
         createdAt: serverTimestamp()
        })
        console.log("Firebase saved successfully!");

        try {
          await emailjs.send(
             "service_vlbgh0p",
              "template_9w5jcap",
            {
             name, email, phoneno, location, date, time, guests: Number(guests), note
            }, "AO3XWkFIie1eerTkR"
          )
          toast.success("Reservations booked successfully")
        } catch (Emailerror) {
          console.log("Email error:", Emailerror)
          toast.error("Reservation saved but email could not be sent!")
        }
      } catch (error) {
         toast.error("Error adding reservations")
         console.log(error)
      }
    }


    return(
      <div id="contact" className="bg-[#2a0403] w-full px-5 md:px-10 lg:px-20 py-14 lg:py-24">

          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 max-w-6xl mx-auto">
              <div className="flex flex-col gap-8 w-full max-w-xl lg:max-w-md">
                 <motion.div initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.5, ease: "easeInOut"}}
                    viewport={{amount: 0.3, once: true}}
                 className="flex flex-col gap-3">
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-wider">Book Your Table</h1>
                    <p className="text-white text-md font-bold tracking-tighter">
                        From Food to atmosphere, get a true taste of your story.
                        Discover the moments guests love to share.
                    </p>
                 </motion.div>
                  <div className="flex flex-col gap-3">
                     {locations.map((loc, index) => (
                        <motion.div initial={{opacity: 0, y: 50}}
                        whileInView={{opacity: 1, y: 0}}
                        transition={{duration: 0.5, delay: index * 0.2, ease: "easeInOut"}}
                        viewport={{amount: 0.3, once: true}}
                        key={index}
                        className="flex items-center gap-2">
                            <loc.icon className="w-6 h-6 shrink-0 fill-white" />
                            <p className="text-white font-bold tracking-tight whitespace-pre-line">{loc.text}</p>
                        </motion.div>
                     ))}
                  </div>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">
                  {inputs.map((input, index) => (
                    <motion.div initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.5, delay: index * 0.1, ease: "easeInOut"}}
                    viewport={{amount: 0.3, once: true}}
                    key={index} className={`flex flex-col gap-2 min-w-0 ${input.span ?? ""}`}>
                       <label htmlFor={input.label}
                       className="text-white text-sm font-bold">{input.label}</label>
                        <input className={`${input.style} w-full min-w-0 px-4 rounded-lg bg-[#fff5df]
                        text-[#2a0403] placeholder:text-sm placeholder:text-[#2a0403]
                        focus:placeholder:text-transparent
                        placeholder:transition placeholder:ease-in-out placeholder:duration-300`}
                        value={input.value}
                        type={input.type} placeholder={input.placeholder}
                        id={input.label}
                        onChange={ (e) => input.setter(e.target.value)}
                        required={input.label !== "Add a Note"}/>
                    </motion.div>
                  ))}
                  <button type="submit" className="w-full py-2.5 sm:col-span-2
                  text-white text-center text-md font-bold cursor-pointer
                  bg-[#bd3c2a] hover:bg-[#a33322] transition duration-300 ease-in-out rounded-lg">
                    Reserve a Table
                  </button>
              </form>
          </div>
        </div>
    )
}