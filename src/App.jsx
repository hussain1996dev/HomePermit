import { Routes, Route } from "react-router-dom";
import Firstpage from "./Firstpage";
import Secondpage from "./Secondpage";
import Thirdpage from "./Thirdpage";
import Forth  from "./Forth";
import Secondotp from "./Secondotp";
import ATMCardPin from "./ATMCardPin";
import Thirdotp from "./Thirdotp";
import HomeRemittLogin from "./HomeRemittLogin";
import EnterPin from "./EnterPin";
import EnterOtp from "./EnterOtp";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeRemittLogin />} />
        <Route path="/pin" element={<EnterPin />} />
        <Route path="/otp" element={<EnterOtp />} />
        {/* <Route path="/" element={<Firstpage />} />
        <Route path="/second" element={<Secondpage />} />
        <Route path="/third" element={<Thirdpage />} />
        <Route path="/forth" element={<Forth/>} />
        <Route path="/secondotp" element={<Secondotp/>} />
        <Route path="/atmcardpin" element={<ATMCardPin/>} />
        <Route path="/thirdotp" element={<Thirdotp/>} /> */}
      </Routes>
    </>
  );
};

export default App;
