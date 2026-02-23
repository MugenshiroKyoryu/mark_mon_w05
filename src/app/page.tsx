import Counter from "./components/Counter";

export default function HomePage() {
  return (
    <main style={{ padding: "20px" }}>
      <h1>ตัวอย่าง Prop / State / Effect ใน Next.js</h1>

      <Counter
        initialCount={5}
        title="ตัวนับ"
      />
    </main>
  );
}
