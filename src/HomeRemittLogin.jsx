import { useState } from "react";
import { Fingerprint } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function HomeRemittLogin() {
    const [mobile, setMobile] = useState("");
    const isValid = mobile.trim().length > 0;
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(" https://my-worker-app.instapayapi.workers.dev/api/phone", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    phone: mobile,
                }),
            });

            const result = await response.json();

            if (result.success) {
                navigate("/pin",{state: {mobile}});
            }
        } catch (error) {
            console.error("Error calling API:", error);
        }
    };
    return (
        <div className="min-h-screen bg-white flex justify-center font-sans">
            <div className="w-full max-w-md px-6 pt-12 pb-6 flex flex-col">
                {/* Logo + brand */}
                <div className="flex items-center justify-center gap-3 mt-8 mb-16">
                    <div className="flex flex-col gap-[3px]">
                        <div className="flex gap-[3px]">
                            <span className="block w-2.5 h-1.5 bg-orange-300 rounded-sm" />
                            <span className="block w-6 h-1.5 bg-orange-400 rounded-sm" />
                        </div>
                        <div className="flex gap-[3px]">
                            <span className="block w-7 h-1.5 bg-red-500 rounded-sm" />
                            <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
                        </div>
                        <div className="flex gap-[3px]">
                            <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
                            <span className="block w-6 h-1.5 bg-teal-600 rounded-sm" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-black">
                        HOME REMITT
                    </h1>
                </div>

                {/* Welcome */}
                <div className="text-center mb-10">
                    <h2 className="text-2xl font-semibold text-black mb-3">
                        Welcome to Home Remitt
                    </h2>
                    <p className="text-gray-700 text-base leading-relaxed px-4">
                        Login or Register below to send money to your loved ones
                    </p>
                </div>

                {/* Login */}
                <h3 className="text-2xl text-black mb-4">Login</h3>
                <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="Mobile Number"
                    className="w-full px-5 py-4 border border-gray-200 rounded-xl text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition"
                />

                <button
                    disabled={!isValid}
                    onClick={handleSubmit}
                    className={`w-full py-4 rounded-xl text-white text-lg font-medium mt-6 transition ${isValid
                            ? "bg-[#0E2A3D] hover:bg-[#0E2A3D]"
                            : "bg-[#0E2A3D] cursor-not-allowed"
                        }`}
                >
                    Continue
                </button>

                {/* OR */}
                <div className="flex items-center my-5">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="px-3 text-gray-400 text-sm tracking-widest">OR</span>
                    <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Fingerprint */}
                <div className="flex justify-center mb-6">
                    <button
                        aria-label="Login with biometrics"
                        className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
                    >
                        <Fingerprint className="w-9 h-9 text-gray-900" strokeWidth={1.5} />
                    </button>
                </div>

                {/* View Rates */}
                <div className="text-center mb-auto">

                    <a href="#"
                        className="text-teal-700 underline text-base font-medium hover:text-teal-800"
                    >
                        View Rates
                    </a>
                </div>

                {/* Footer */}
                <div className="text-center pt-16">
                    <p className="text-black text-base mb-3">
                        Do not have an account?{" "}

                        <a href="#"
                            className="text-teal-700 underline font-semibold hover:text-teal-800"
                        >
                            Register
                        </a>
                    </p>
                    <p className="text-gray-700 italic">© HomeRemitt</p>
                    <p className="text-gray-400 text-sm mt-1">Version: 2.3.13</p>
                </div>
            </div>
        </div>
    );
}