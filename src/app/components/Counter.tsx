"use client";

import { useState, useEffect } from "react";

// ประกาศชนิดของ Props
type CounterProps = {
  initialCount: number;
  title: string;
};

export default function Counter({ initialCount, title }: CounterProps) {
  // state
  const [count, setCount] = useState<number>(initialCount);
  const [isEven, setIsEven] = useState<boolean>(initialCount % 2 === 0);

  // effect: ทำงานเมื่อ count เปลี่ยน
  useEffect(() => {
    setIsEven(count % 2 === 0);
    console.log("ค่าปัจจุบัน:", count);
  }, [count]);

  // functions
  const handleIncrease = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(initialCount);
  };

  return (
    <section
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        marginTop: "16px",
        maxWidth: "300px",
      }}
    >
      <h2>{title}</h2>

      <p>ค่าปัจจุบัน: {count}</p>
      <p>สถานะ: {isEven ? "เป็นเลขคู่" : "เป็นเลขคี่"}</p>

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <button onClick={handleDecrease}>-1</button>
        <button onClick={handleReset}>รีเซ็ต</button>
        <button onClick={handleIncrease}>+1</button>
      </div>
    </section>
  );
}
