import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

const Contacts = () => {
    return (
        <div 
        id="Contact"
        className="max-w-6xl mx-auto py-10  px-10">

            {/* Title */}
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl md:text-4xl font-bold text-center text-green-600"
            >
                Contact Us
            </motion.h2>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-center text-gray-600 mt-2 mb-10"
            >
                Have questions? We're here to help!
            </motion.p>

            {/* Layout */}
            <div className="grid md:grid-cols-2 gap-10">

                {/* LEFT SIDE FORM */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-green-50 border border-green-300 p-8 rounded-2xl shadow-xl h-[420px] overflow-y-auto"
                >

                    <form className="space-y-5">

                        <div>
                            <label className=" mb-1 font-medium text-green-700">
                                Your Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full px-4 py-3 border rounded-lg text-gray-700"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-green-700">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 border rounded-lg text-gray-700"
                            />
                        </div>

                        <div>
                            <label className=" mb-1 font-medium text-green-700">
                                Message
                            </label>
                            <textarea
                                rows="2"
                                placeholder="Write your message..."
                               className="w-full px-4 py-3 border rounded-lg text-gray-700"
                            ></textarea>
                        </div>

                        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg transition cursor-pointer">
                            Send Message
                        </button>

                    </form>
                </motion.div>

                {/* RIGHT SIDE CONTACT INFO */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6 h-[420px] overflow-y-auto"
                >
                    {/* Phone */}
                    <div className="flex items-center gap-4 p-3 bg-white rounded-2xl shadow-lg">
                        <Phone className="text-green-500" size={25} />
                        <div>
                            <h4 className="text-lg font-semibold text-green-500">Phone</h4>
                            <p className="text-gray-700">+8801679388781</p>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-4 p-3 bg-white rounded-2xl shadow-lg">
                        <Mail className="text-green-500" size={25} />
                        <div>
                            <h4 className="text-lg font-semibold text-green-500">Email</h4>
                            <p className="text-gray-700">rousinmd@gmail.com</p>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-4 p-3 bg-white rounded-2xl shadow-lg">
                        <MapPin className="text-green-500" size={25} />
                        <div>
                            <h4 className="text-lg font-semibold text-green-500">Location</h4>
                            <p className="text-gray-700">Dhaka, Bangladesh</p>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="overflow-hidden rounded-2xl shadow-lg">
                        <iframe
                            title="map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.701670199284!2d90.399452!3d23.761137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8bb62e1d017%3A0x593ad4baaff810bb!2sDhaka!5e0!3m2!1sen!2sbd!4v1700000000000"
                            width="100%"
                            height="200"
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default Contacts;
