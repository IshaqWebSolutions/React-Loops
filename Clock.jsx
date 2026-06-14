import { useEffect, useState } from "react";

function Clock({ user }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  });

  return (
    <div>
      <h3>Digital Clock</h3>
      <h1> <span style={{
        color: user,
        backgroundColor: "black",
        width: "150px",
        height: "40px",
        margin: "10px",
        position: "absolute",
        left: "50%",
        transform: "translateX(-50%)",
        padding: "10px",
        paddingLeft: "40px",
        paddingBottom: "10px",
        borderRadius: "10px",
      }}>{time}</span></h1>
    </div>
  )
}

export default Clock;