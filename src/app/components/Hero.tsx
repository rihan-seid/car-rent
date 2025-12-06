export default function Hero() {
  return (
    <section className="w-full">
      <div className="text-center pt-10">
        <p className="text-gray-500 tracking-wide">HOME/ABOUT US</p>
        <h1 className="text-4xl font-bold mt-2">Who We are</h1>
      </div>

      <img
        src="/hero-cover.png"
        className="w-full mt-10"
        alt="hero"
      />
    </section>
  );
}
