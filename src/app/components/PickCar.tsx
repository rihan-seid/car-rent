"use client";

export default function PickCar() {
  return (
    <section className="w-full bg-[#F7F8FA] pt-20 pb-32 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-12">

        {/* LEFT SIDE */}
        <div className="flex-1">
          {/* Pick the car label */}
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-[#FF3D3D]/10 flex items-center justify-center">
              <span className="text-[#FF3D3D] text-xl font-bold">→</span>
            </div>
            <p className="text-[14px] font-bold tracking-wide">
              PICK THE CAR!
            </p>
          </div>

          {/* Car Image Block */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <img
              src="/images/red-bmw.png"
              alt="Red BMW"
              className="w-full object-contain"
            />
          </div>
        </div>

        {/* RIGHT SIDE PANEL */}
        <div className="w-full md:w-[420px]">
          <div className="bg-white rounded-2xl shadow-xl p-10">
            <p className="text-[12px] font-semibold tracking-wide text-gray-700">
              OUR JOURNEY
            </p>

            <h2 className="text-[38px] leading-[1.1] font-extrabold mt-3 mb-6">
              Pioneering <br /> Premium Car <br /> Rentals
            </h2>

            <p className="text-[15px] text-gray-600 leading-relaxed">
              Whether you need a dependable car for personal use or delivery
              work over the long haul, or just a quick rental for a week or
              fortnight, we've got you covered. Same reliable cars, same clear
              pricing, no lock-ins. We’re locals who believe good business is
              personal. From helping you pick the right car to checking in
              along the way, we aim to earn your trust week after week. With GO
              Rentz, you get reliability, fairness, and support — so you can
              focus on the road and your goals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
