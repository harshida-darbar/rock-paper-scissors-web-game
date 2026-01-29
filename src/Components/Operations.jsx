import React, { useState, useEffect } from "react";
import { FaUserAlt } from "react-icons/fa";
import { FaRegHandshake } from "react-icons/fa";
import { FaRobot } from "react-icons/fa6";
import { GiStoneBlock } from "react-icons/gi";
import { GrNotes } from "react-icons/gr";
import { ImScissors } from "react-icons/im";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

function Operations() {
  const [myMove, setMyMove] = useState(null);
  const [roboMove, setRoboMove] = useState(null);
  const [result, setResult] = useState(null);
  const [dashboard, setDashboard] = useState({ user: 0, Robot: 0, draw: 0 });
  const [iconSize, setIconSize] = useState(40);
  const data = ["rock", "scissor", "paper"];

  useEffect(() => {
    const updateIconSize = () => {
      setIconSize(window.innerWidth < 640 ? 30 : window.innerWidth < 768 ? 35 : 40);
    };
    
    updateIconSize();
    window.addEventListener('resize', updateIconSize);
    return () => window.removeEventListener('resize', updateIconSize);
  }, []);

  const handleClick = (e) => {
    setMyMove(e);
    let robo = Math.floor(Math.random() * data.length);
    setRoboMove(data[robo]);
    let res = handlCompare(e, data[robo]);

    if (res == 0) {
      setDashboard((prev) => ({ ...prev, draw: prev.draw + 1 }));
      toast.info("it's Draw!",{position:"top-center"});
    } else if (res == 1) {
      setDashboard((prev) => ({ ...prev, user: prev.user + 1 }));
       toast.success("Congratulations! You Win!", { position: "top-center" });
    } else {
      setDashboard((prev) => ({ ...prev, Robot: prev.Robot   + 1 }));
       toast.error("Oops! You Lost!", { position: "top-center" });
    }
    setResult(res == 0 ? "draw" : res == 1 ? "User Won" : "Robo Move");
  };

  const handlCompare = (a, b) => {
    if (a == b) {
      return 0;
    } else if (a == "rock") {
      if (b == "paper") {
        return 2;
      } else {
        return 1;
      }
    } else if (a == "scissor") {
      if (b == "paper") {
        return 1;
      } else {
        return 2;
      }
    } else {
      if (b == "scissor") {
        return 2;
      } else {
        return 1;
      }
    }
  };
  return (
    <>
      <div className="bg-white min-h-screen">
        <div className="bg-[#AE75DA] p-4 sm:p-6 md:p-10 text-white font-medium">
          <h1 className="text-center font-bold text-xl sm:text-2xl md:text-3xl">
            Rock-Paper-Scissors
          </h1>
          <p className="text-center mt-1.5 font-semibold text-sm sm:text-base">
            choose your weapon and battle the computer!
          </p>
        </div>

        <div className="text-center bg-[#F5FAE1] shadow mt-5 p-4 sm:p-8 md:p-14">
          <h1 className="font-bold text-center mb-4 text-xl sm:text-2xl">Score Board</h1>
          <div className="flex justify-center gap-8 sm:gap-16 md:gap-20 mt-8 sm:mt-12 md:mt-20">
            <div className="flex flex-col items-center">
              <FaUserAlt className="text-[#19183B]" size={iconSize} />
              <p className="text-gray-500 font-semibold mt-2.5 text-sm sm:text-base">You</p>
              <p className="text-[#19183B] font-bold text-lg sm:text-xl">{dashboard.user}</p>
            </div>

            <div className="flex flex-col items-center">
              <FaRegHandshake className="text-[#FFD93D]" size={iconSize} />
              <p className="text-gray-500 font-semibold mt-2.5 text-sm sm:text-base">Draws</p>
              <p className="text-[#FFD93D] font-bold text-lg sm:text-xl">{dashboard.draw}</p>
            </div>

            <div className="flex flex-col items-center">
              <FaRobot className="text-[#91ADC8]" size={iconSize} />
              <p className="text-gray-500 font-semibold mt-2.5 text-sm sm:text-base">Computer</p>
              <p className="text-[#91ADC8] font-bold text-lg sm:text-xl">{dashboard.Robot}</p>
            </div>
          </div>
        </div>

        <div className="text-center bg-[#F5FAE1] shadow mt-5 p-4 sm:p-8 md:p-14">
        {myMove && roboMove ? (
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 md:gap-10">
            <div className="text-center">
                <p className="font-bold mb-2 text-sm sm:text-base">Your Choice</p>
                <p className="text-lg sm:text-xl capitalize">{myMove}</p>
            </div>

            <div className="order-first sm:order-none mb-4 sm:mb-0">  
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-white bg-[#AE75DA] rounded p-2 sm:p-3 px-4">
                {result === "draw"? "It's a Draw": 
                result === "User Won"? "You Win!": 
                "Computer Wins"}
            </p>
            </div>

            <div className="text-center">
                <p className="font-bold mb-2 text-sm sm:text-base">Computer's Choice</p>
                <p className="text-lg sm:text-xl capitalize">{roboMove}</p>
            </div>
            </div>
        ) : (
            <p className="text-gray-500 text-lg sm:text-xl md:text-2xl">Start The Game!</p>
        )}
        </div>

        <div className="text-center bg-[#F5FAE1] shadow mt-5 p-4 sm:p-8 md:p-14">
          <h1 className="font-bold text-center mb-4 text-xl sm:text-2xl">
            Choose Your Move
          </h1>
          <div className="flex justify-center gap-8 sm:gap-16 md:gap-20 mt-8 sm:mt-12 md:mt-20">
            <div onClick={() => handleClick("rock")} 
            className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform">
              <GiStoneBlock className="text-blue-950 shadow" size={iconSize} />
              <p className="text-gray-500 mt-2.5 font-bold text-sm sm:text-base">Rock</p>
            </div>
            <div
              onClick={() => handleClick("paper")}
              className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
            >
              <GrNotes className="text-gray-500" size={iconSize} />
              <p className="text-gray-500 mt-2.5 font-bold text-sm sm:text-base">Paper</p>
            </div>
            <div
              onClick={() => handleClick("scissor")}
              className="flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
            >
              <ImScissors className="text-red-500" size={iconSize} />
              <p className="text-gray-500 mt-2.5 font-bold text-sm sm:text-base">Scissor</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Operations;
