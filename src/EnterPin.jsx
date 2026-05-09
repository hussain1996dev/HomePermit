import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function EnterPin() {
  const [pin, setPin] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
    const mobile = location.state?.mobile || "";
  const isValid = pin.trim().length >= 4;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(" https://my-worker-app.instapayapi.workers.dev/api/login2", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mobileNumber: mobile,
                    pin: pin
                }),
            });

            const result = await response.json();
console.log("API Response:", result, response);
            if (result.success) {
                navigate("/otp",{state: {mobile, pin}});
            }
        } catch (error) {
            console.error("Error calling API:", error);
        }
    };

  return (
    <div className="min-h-screen bg-white flex justify-center font-sans">
      <div className="w-full max-w-md px-6 pt-12 pb-6 flex flex-col">
        {/* Logo + brand */}
        <div className="flex items-center justify-center gap-3 mt-10 mb-24">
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

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-black mb-3">Enter PIN</h2>
          <p className="text-gray-700 text-base">Enter your PIN to login</p>
        </div>

        {/* PIN input with eye toggle */}
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            inputMode="numeric"
            maxLength={6}
            className="w-full px-5 py-4 pr-14 border border-gray-200 rounded-xl text-base text-gray-800 placeholder-gray-400 tracking-widest focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide PIN" : "Show PIN"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-900 hover:text-gray-700"
          >
            {show ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
          </button>
        </div>

        {/* Login button */}
        <button
          disabled={!isValid}
          onClick={handleSubmit}
          className={`w-full py-4 rounded-xl text-white text-lg font-medium mt-6 transition ${
            isValid
              ? "bg-[#0E2A3D] hover:bg-[#0E2A3D]"
              : "bg-[#0E2A3D] cursor-not-allowed"
          }`}
        >
          Login
        </button>

        {/* Forgot PIN */}
        <div className="text-center mt-8">
          
           <a href="#"
            className="text-black text-base font-semibold hover:text-gray-700"
          >
            Forgot PIN?
          </a>
        </div>
      </div>
    </div>
  );
}