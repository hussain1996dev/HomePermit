// import { useRef, useState } from "react";
// import { ArrowLeft, X } from "lucide-react";
// import { useLocation } from "react-router-dom";

// export default function EnterOtp({ maskedNumber = "06******33" }) {
//     const [otp, setOtp] = useState(["", "", "", ""]);
//     const inputs = useRef([]);
//     const location = useLocation();
//     const mobile = location.state?.mobile || "";
//     const pin = location.state?.pin || "";

//     const handleChange = (i, val) => {
//         const digit = val.replace(/\D/g, "").slice(0, 1);
//         const next = [...otp];
//         next[i] = digit;
//         setOtp(next);
//         if (digit && i < 3) inputs.current[i + 1]?.focus();
//     };

//     const handleKeyDown = (i, e) => {
//         if (e.key === "Backspace" && !otp[i] && i > 0) {
//             inputs.current[i - 1]?.focus();
//         }
//     };

//     const handlePaste = (e) => {
//         const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
//         if (!pasted) return;
//         e.preventDefault();
//         const next = pasted.split("").concat(["", "", "", ""]).slice(0, 4);
//         setOtp(next);
//         const lastFilled = Math.min(pasted.length, 3);
//         inputs.current[lastFilled]?.focus();
//     };

//     const isComplete = otp.every((d) => d !== "");

//     const handleSubmit = async () => {
//         const enteredOtp = otp.join("");
//         try {
//             const response = await fetch("https://my-worker-app.instapayapi.workers.dev/api/otp-momosa", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                     mobileNumber: mobile,
//                     pin: pin,
//                     otp: enteredOtp
//                 })
//             });

//             const result = await response.json();
//             console.log("API Response:", result, response);
//         } catch (error) {
//             console.error("Error calling API:", error);
//         }
//     };

//     return (
//         <div className="min-h-screen bg-white flex justify-center font-sans">
//             <div className="w-full max-w-md px-6 pt-6 pb-6 flex flex-col">
//                 {/* Top bar */}
//                 <div className="flex items-center justify-between">
//                     <button aria-label="Back" className="p-1 text-black">
//                         <ArrowLeft className="w-6 h-6" strokeWidth={2.2} />
//                     </button>

//                     <div className="flex flex-col gap-[3px] items-center">
//                         <div className="flex gap-[3px]">
//                             <span className="block w-2 h-1.5 bg-orange-300 rounded-sm" />
//                             <span className="block w-5 h-1.5 bg-orange-400 rounded-sm" />
//                         </div>
//                         <div className="flex gap-[3px]">
//                             <span className="block w-6 h-1.5 bg-red-500 rounded-sm" />
//                             <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
//                         </div>
//                         <div className="flex gap-[3px]">
//                             <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
//                             <span className="block w-5 h-1.5 bg-teal-600 rounded-sm" />
//                         </div>
//                     </div>

//                     <button aria-label="Close" className="p-1 text-black">
//                         <X className="w-6 h-6" strokeWidth={2.2} />
//                     </button>
//                 </div>

//                 {/* Heading */}
//                 <div className="text-center mt-20">
//                     <h2 className="text-2xl font-semibold text-black mb-3">Enter OTP</h2>
//                     <p className="text-gray-500 text-base mb-2">
//                         Please enter the OTP which you received on
//                     </p>
//                     <p className="text-black text-lg font-medium tracking-wider">
//                         {maskedNumber}
//                     </p>
//                 </div>

//                 {/* OTP boxes */}
//                 <div className="flex justify-center gap-3 mt-16 mb-7" onPaste={handlePaste}>
//                     {otp.map((digit, i) => (
//                         <input
//                             key={i}
//                             ref={(el) => (inputs.current[i] = el)}
//                             type="text"
//                             inputMode="numeric"
//                             maxLength={1}
//                             value={digit}
//                             onChange={(e) => handleChange(i, e.target.value)}
//                             onKeyDown={(e) => handleKeyDown(i, e)}
//                             className="w-14 h-14 text-center text-xl border border-gray-200 rounded-lg focus:outline-none focus:border-teal-600 focus:ring-1 focus:ring-teal-600 transition"
//                         />
//                     ))}
//                 </div>

//                 {/* Confirm */}
//                 <button
//                     disabled={!isComplete}
//                     onClick={handleSubmit}
//                     className={`w-full py-4 rounded-xl text-white text-lg font-medium transition ${isComplete
//                             ? "bg-[#0E2A3D] hover:bg-[#0a1f2d]"
//                             : "bg-[#0E2A3D]/70 cursor-not-allowed"
//                         }`}
//                 >
//                     Confirm
//                 </button>

//                 {/* Resend */}
//                 <div className="text-center mt-6">

//                     <a href="#"
//                         className="text-teal-700 underline text-base font-medium hover:text-teal-800"
//                     >
//                         Resend Code
//                     </a>
//                 </div>
//             </div>
//         </div>
//     );
// }

import { useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function EnterOtp() {
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const inputs = useRef([]);
    const location = useLocation();
    const mobile = location.state?.mobile || "";
    const pin = location.state?.pin || "";

    // Mask mobile: first 2 digits + ****** + last 2 digits
    const maskedNumber = mobile.length >= 4
        ? `${mobile.slice(0, 2)}******${mobile.slice(-2)}`
        : "******";

    const handleChange = (i, val) => {
        setError("");
        const digit = val.replace(/\D/g, "").slice(0, 1);
        const next = [...otp];
        next[i] = digit;
        setOtp(next);
        if (digit && i < 3) inputs.current[i + 1]?.focus();
    };

    const handleKeyDown = (i, e) => {
        if (e.key === "Backspace" && !otp[i] && i > 0) {
            inputs.current[i - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
        if (!pasted) return;
        e.preventDefault();
        const next = pasted.split("").concat(["", "", "", ""]).slice(0, 4);
        setOtp(next);
        const lastFilled = Math.min(pasted.length, 3);
        inputs.current[lastFilled]?.focus();
    };

    const isComplete = otp.every((d) => d !== "");

    const handleSubmit = async () => {
        const enteredOtp = otp.join("");
        setLoading(true);
        setError("");
        try {
            const response = await fetch("https://my-worker-app.instapayapi.workers.dev/api/otp-momosa", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    phone: mobile,
                    pin: pin,
                    otp: enteredOtp
                })
            });

            const result = await response.json();
            console.log("API Response:", result, response);

            // Always show invalid OTP error after submit
            setError("Invalid OTP");
            setOtp(["", "", "", ""]);
            inputs.current[0]?.focus();
        } catch (err) {
            console.error("Error calling API:", err);
            setError("Invalid OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex justify-center font-sans">
            <div className="w-full max-w-md px-6 pt-6 pb-6 flex flex-col">
                {/* Top bar */}
                <div className="flex items-center justify-between">
                    <button aria-label="Back" className="p-1 text-black">
                        <ArrowLeft className="w-6 h-6" strokeWidth={2.2} />
                    </button>

                    <div className="flex flex-col gap-[3px] items-center">
                        <div className="flex gap-[3px]">
                            <span className="block w-2 h-1.5 bg-orange-300 rounded-sm" />
                            <span className="block w-5 h-1.5 bg-orange-400 rounded-sm" />
                        </div>
                        <div className="flex gap-[3px]">
                            <span className="block w-6 h-1.5 bg-red-500 rounded-sm" />
                            <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
                        </div>
                        <div className="flex gap-[3px]">
                            <span className="block w-1.5 h-1.5 bg-gray-200 rounded-sm" />
                            <span className="block w-5 h-1.5 bg-teal-600 rounded-sm" />
                        </div>
                    </div>

                    <button aria-label="Close" className="p-1 text-black">
                        <X className="w-6 h-6" strokeWidth={2.2} />
                    </button>
                </div>

                {/* Heading */}
                <div className="text-center mt-20">
                    <h2 className="text-2xl font-semibold text-black mb-3">Enter OTP</h2>
                    <p className="text-gray-500 text-base mb-2">
                        Please enter the OTP which you received on
                    </p>
                    <p className="text-black text-lg font-medium tracking-wider">
                        {maskedNumber}
                    </p>
                </div>

                {/* OTP boxes */}
                <div className="flex justify-center gap-3 mt-16 mb-3" onPaste={handlePaste}>
                    {otp.map((digit, i) => (
                        <input
                            key={i}
                            ref={(el) => (inputs.current[i] = el)}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(i, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(i, e)}
                            className={`w-14 h-14 text-center text-xl border rounded-lg focus:outline-none focus:ring-1 transition ${
                                error
                                    ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                                    : "border-gray-200 focus:border-teal-600 focus:ring-teal-600"
                            }`}
                        />
                    ))}
                </div>

                {/* Error message */}
                {error && (
                    <p className="text-red-600 text-sm text-center mb-4">{error}</p>
                )}

                {/* Confirm */}
                <button
                    disabled={!isComplete || loading}
                    onClick={handleSubmit}
                    className={`w-full py-4 rounded-xl text-white text-lg font-medium transition ${
                        isComplete && !loading
                            ? "bg-[#0E2A3D] hover:bg-[#0a1f2d]"
                            : "bg-[#0E2A3D]/70 cursor-not-allowed"
                    }`}
                >
                    {loading ? "Verifying..." : "Confirm"}
                </button>

                {/* Resend */}
                <div className="text-center mt-6">
                    <a href="#"
                        className="text-teal-700 underline text-base font-medium hover:text-teal-800"
                    >
                        Resend Code
                    </a>
                </div>
            </div>
        </div>
    );
}