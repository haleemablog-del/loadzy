import Link from "next/link";

export const metadata = {
  title: "Ape Auto Transport Services | LOADZY",
  description:
    "Explore Ape Auto transport options for small goods and local deliveries with LOADZY.",
};

export default function ApeAutoPage() {
  return (
    <main className="min-h-screen bg-[#f8f7ef] text-[#081020]">
      <section className="bg-gradient-to-br from-[#075b42] via-[#06452f] to-[#081020] px-5 py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-black uppercase tracking-widest text-[#b5ff00]">
              APE AUTO TRANSPORT
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">
              Ape Auto Transport
              <span className="block text-[#b5ff00]">
                For Local Deliveries
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">
              Looking for transport for smaller goods and local delivery
              requirements? Share your pickup and delivery details with
              LOADZY to discuss suitable transport options.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/#book"
                className="rounded-xl bg-[#b5ff00] px-7 py-4 font-black text-[#081020] transition hover:bg-white"
              >
                Get Transport Price →
              </Link>

              <a
                href="https://wa.me/919019499448?text=Hello%20LOADZY%2C%20I%20need%20Ape%20Auto%20transport."
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/40 px-7 py-4 font-black text-white transition hover:bg-white/10"
              >
                WhatsApp LOADZY
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-10 text-center">
            <div className="text-8xl">🛺</div>
            <h2 className="mt-6 text-2xl font-black">
              Local Goods Transport
            </h2>
            <p className="mt-3 leading-7 text-white/80">
              A transport option to discuss for smaller goods and
              suitable local delivery requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              APE AUTO BENEFITS
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Local transport made simple
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
              Contact LOADZY with your delivery requirements to discuss
              suitable vehicle availability.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              ["📍", "Local Deliveries", "Share your pickup and destination details."],
              ["📦", "Small Goods", "Tell us about the goods you need to transport."],
              ["🤝", "Booking Support", "Contact LOADZY to discuss your requirement."],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-[#e2e0d5] bg-[#fdfdf6] p-7 text-center shadow-sm"
              >
                <div className="text-4xl">{icon}</div>
                <h3 className="mt-4 text-xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-[#687366]">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#081020] px-6 py-12 text-center text-white">
            <h2 className="text-3xl font-black">
              Need local transport?
            </h2>
            <p className="mt-4 text-white/80">
              Share your requirement with LOADZY.
            </p>
            <Link
              href="/#book"
              className="mt-7 inline-flex rounded-xl bg-[#b5ff00] px-7 py-4 font-black text-[#081020]"
            >
              Book Transport →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}