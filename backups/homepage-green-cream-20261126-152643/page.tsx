
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "./lib/supabase";

const locations = [
  "Chennai", "Bangalore", "Bengaluru", "Coimbatore", "Salem",
  "Madurai", "Tirupattur", "Vaniyambadi", "Vellore", "Hosur",
  "Krishnagiri", "Tirunelveli", "Trichy", "Erode", "Tiruppur",
  "Dharmapuri", "Kanchipuram", "Thanjavur", "Dindigul",
  "Pondicherry", "Hyderabad", "Mumbai", "Delhi", "Pune",
  "Kolkata", "Ahmedabad",
];

const truckTypes = [
  "Tata Ace", "7FT Truck", "10FT Truck", "14FT Truck",
  "17FT Truck", "20FT Truck", "22FT Truck", "24FT Truck",
  "34FT Truck", "Multi-Axle Truck",
];

const popularRoutes = [
  ["Chennai → Bangalore", "/routes/chennai/bangalore"],
  ["Bangalore → Hyderabad", "/routes/bangalore/hyderabad"],
  ["Chennai → Hyderabad", "/routes/chennai/hyderabad"],
  ["Coimbatore → Kochi", "/routes/coimbatore/kochi"],
  ["Kochi → Bangalore", "/routes/kochi/bangalore"],
  ["Chennai → Vijayawada", "/routes/chennai/vijayawada"],
  ["Hyderabad → Vijayawada", "/routes/hyderabad/vijayawada"],
  ["Madurai → Coimbatore", "/routes/madurai/coimbatore"],
  ["Salem → Bangalore", "/routes/salem/bangalore"],
  ["Tirupattur → Chennai", "/routes/tirupattur/chennai"],
  ["Chennai → Mumbai", "/routes/chennai/mumbai"],
  ["Bangalore → Pune", "/routes/bangalore/pune"],
  ["Hyderabad → Nagpur", "/routes/hyderabad/nagpur"],
  ["Chennai → Kolkata", "/routes/chennai/kolkata"],
  ["Bangalore → Delhi", "/routes/bangalore/delhi"],
  ["Chennai → Ahmedabad", "/routes/chennai/ahmedabad"],
  ["Hyderabad → Jaipur", "/routes/hyderabad/jaipur"],
  ["Coimbatore → Mumbai", "/routes/coimbatore/mumbai"],
  ["Chennai → Bhubaneswar", "/routes/chennai/bhubaneswar"],
  ["Bangalore → Lucknow", "/routes/bangalore/lucknow"],
];

const services = [
  {
    icon: "🚚",
    title: "Full Truck Load (FTL)",
    description: "Book a truck for your complete shipment and route.",
  },
  {
    icon: "📦",
    title: "Part Load (LTL)",
    description: "Transport smaller shipments, subject to route availability.",
  },
  {
    icon: "🏠",
    title: "Packers & Movers",
    description: "Transport support for household shifting requirements.",
  },
  {
    icon: "🛋️",
    title: "Household Shifting",
    description: "Truck options for furniture and household goods.",
  },
  {
    icon: "🏭",
    title: "Commercial & Industrial",
    description: "Transport options for business and industrial goods.",
  },
  {
    icon: "🥬",
    title: "Fruits & Vegetables",
    description: "Truck options for agricultural and perishable goods.",
  },
  {
    icon: "📍",
    title: "Local & City Delivery",
    description: "Transport requirements within cities and nearby areas.",
  },
  {
    icon: "🛣️",
    title: "Intercity & Interstate",
    description: "Connect cities and states through transport routes.",
  },
];

type Review = {
  id: string | number;
  customer_name: string;
  rating: number;
  review: string;
};

export default function Home() {
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [truck, setTruck] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [loadType, setLoadType] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [selectedLoadId, setSelectedLoadId] = useState("");
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [submitting, setSubmitting] = useState(false);

  // Read booking details passed from other LOADZY pages.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    const params = new URLSearchParams(window.location.search);

    setSelectedLoadId(params.get("loadId") || "");
    setPickup(params.get("pickup") || "");
    setDelivery(params.get("delivery") || "");
    setLoadType(params.get("loadType") || "");
    setTruck(params.get("truck") || "");
    setPickupDate(params.get("pickupDate") || "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Load approved customer reviews from Supabase.
  useEffect(() => {
    async function loadReviews() {
      const { data, error } = await supabase
        .from("reviews")
        .select("id, customer_name, rating, review")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error && data) {
        setReviews(data as Review[]);
      }
    }

    loadReviews();
  }, []);

  const pickupSuggestions = locations
    .filter((location) =>
      location.toLowerCase().includes(pickup.toLowerCase())
    )
    .slice(0, 5);

  const deliverySuggestions = locations
    .filter((location) =>
      location.toLowerCase().includes(delivery.toLowerCase())
    )
    .slice(0, 5);

  async function checkAvailability() {
    if (
      !customerName.trim() ||
      !phone.trim() ||
      !pickup.trim() ||
      !delivery.trim() ||
      !loadType ||
      !truck ||
      !pickupDate
    ) {
      setMessage("Please fill in all the booking details.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    if (pickup.trim().toLowerCase() === delivery.trim().toLowerCase()) {
      setMessage("Pickup and delivery locations must be different.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const { error } = await supabase.from("bookings").insert([
      {
        customer_name: customerName.trim(),
        phone,
        pickup: pickup.trim(),
        delivery: delivery.trim(),
        load_type: loadType,
        truck,
        pickup_date: pickupDate,
        load_id: selectedLoadId ? Number(selectedLoadId) : null,
        status: "new",
      },
    ]);

    if (error) {
      console.error("Booking save error:", error);
      setMessage("Unable to save your booking. Please try again.");
      setSubmitting(false);
      return;
    }

    const { error: leadError } = await supabase.from("leads").insert([
      {
        customer_name: customerName.trim(),
        phone,
        pickup: pickup.trim(),
        delivery: delivery.trim(),
        load_type: loadType,
        truck_type: truck,
        pickup_date: pickupDate,
        source: "booking_form",
        status: "new",
      },
    ]);

    if (leadError) {
      console.error("Lead save error:", leadError);
    }

    const whatsappMessage = `LOADZY Booking Request

Customer Name: ${customerName}
Phone: ${phone}
Pickup: ${pickup}
Delivery: ${delivery}
Load Type: ${loadType}
Truck: ${truck}
Pickup Date: ${pickupDate}`;

    const whatsappUrl =
      `https://wa.me/919019499448?text=${encodeURIComponent(whatsappMessage)}`;

    setMessage("Booking saved successfully. Opening WhatsApp...");
    setSubmitting(false);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  function bookNow() {
    window.location.href = "tel:+919019499448";
  }

  return (
    <main className="min-h-screen bg-[#f5f5eb] text-[#081020]">

      {/* Top information bar */}
      <div className="bg-[#081020] px-4 py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Reliable transport. Simple booking. Across India.
      </div>

      {/* Navigation */}
     <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#081020] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">

          <Link href="/" className="shrink-0">
            <img
             src="/loadzy-icon.png"
              alt="LOADZY"
             className="h-16 w-auto object-contain sm:h-20"
            />
          </Link>

         <div className="hidden items-center gap-5 text-sm font-semibold text-white xl:flex">
            <a href="#book" className="hover:text-[#386800]">Book a Truck</a>
            <a href="#loads" className="hover:text-[#386800]">Find Loads</a>
            <a href="#trucks" className="hover:text-[#386800]">Truck Types</a>
            <Link href="/truck-rates" className="hover:text-[#386800]">Truck Rates</Link>
            <Link href="/routes" className="hover:text-[#386800]">Routes</Link>
            <Link href="/about" className="hover:text-[#386800]">About</Link>
            <Link href="/services" className="hover:text-[#386800]">Services</Link>
            <a href="#faq" className="hover:text-[#386800]">FAQ</a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="tel:+919019499448"
              className="hidden rounded-xl bg-[#b5ff00] px-5 py-3 text-sm font-bold text-[#081020] transition hover:bg-[#a5ed00] sm:inline-flex"
            >
              Call LOADZY
            </a>

            <details className="relative xl:hidden">
              <summary className="cursor-pointer list-none rounded-xl border border-[#dfe4d5] bg-white px-4 py-3 text-sm font-bold text-[#254800]">
                ☰ Menu
              </summary>

              <div className="absolute right-0 top-full mt-3 max-h-[75vh] w-64 overflow-y-auto rounded-2xl border border-[#dfe4d5] bg-[#fdfdf6] p-3 shadow-xl">
                <div className="flex flex-col gap-1 text-sm font-semibold text-[#17251b]">
                  <a href="#book" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Book a Truck</a>
                  <a href="#loads" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Find Loads</a>
                  <a href="#trucks" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Truck Types</a>
                  <Link href="/truck-rates" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Truck Rates</Link>
                  <Link href="/routes" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Routes</Link>
                  <Link href="/about" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">About Us</Link>
                  <Link href="/services" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Services</Link>
                  <a href="#faq" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">FAQ</a>
                  <Link href="/reviews" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Reviews</Link>
                  <Link href="/mobile-app" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Mobile App</Link>
                  <Link href="/track-shipment" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Track Shipment</Link>
                  <Link href="/contact" className="rounded-lg px-4 py-3 hover:bg-[#e8e8d8]">Contact</Link>
                </div>
              </div>
            </details>
          </div>
        </div>
      </nav>

      
      {/* Hero */}
      <section
        className="relative flex min-h-[560px] items-center bg-[#081020] bg-cover bg-center text-white sm:min-h-[640px]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(5,15,28,0.94) 0%, rgba(5,15,28,0.72) 48%, rgba(5,15,28,0.12) 100%), url('/loadzy-hero.png')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-[#b5ff00]/50 bg-[#081020]/40 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#b5ff00]">
              Logistics made simple
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Book Trucks, Move Goods
              <span className="block text-[#b5ff00]">
                Anywhere in India
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-white sm:text-lg">
              A smarter way to book transport, explore truck options and
              connect with reliable transport services across India.
            </p>

            <div className="mt-7 flex flex-wrap gap-5 text-sm font-bold text-white">
              <span>🛡️ No Broker</span>
              <span>✓ Simple Booking</span>
              <span>🚚 Multiple Truck Options</span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#book"
                className="rounded-xl bg-[#b5ff00] px-7 py-4 font-black text-[#081020] shadow-lg transition hover:bg-white"
              >
                Book a Truck →
              </a>

              <Link
                href="/truck-owner#load-search"
                className="rounded-xl border border-white/60 bg-[#081020]/30 px-7 py-4 font-black text-white transition hover:bg-white/10"
              >
                Book a Load
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Booking form */}
    <section
  id="book"
  className="relative z-20 -mt-20 bg-transparent px-4 pb-12 sm:px-6"
>
  <div className="mx-auto max-w-7xl rounded-[28px] border border-[#e5e0d5] bg-[#fdfbf5] p-5 shadow-2xl sm:p-7"
  >
          <div className="flex flex-col gap-4 border-b border-[#e8e3d8] pb-5 lg:flex-row lg:items-center lg:justify-between">

  <div className="flex flex-wrap gap-3">
    <a
      href="#book"
      className="inline-flex items-center gap-3 rounded-xl bg-[#386800] px-7 py-4 font-black text-white shadow-md"
    >
      🚚 Book a Truck
    </a>

    <Link
      href="/truck-owner#load-search"
      className="inline-flex items-center gap-3 rounded-xl border border-[#ded9cf] bg-white px-7 py-4 font-black text-[#081020] transition hover:border-[#386800]"
    >
      📦 Book a Load
    </Link>
  </div>

  <div className="flex flex-wrap items-center gap-3 rounded-xl bg-[#f0f4df] px-5 py-4 text-sm font-bold text-[#254800]">
    <span className="text-xl text-[#386800]">⚡</span>
    <span>Multiple Truck Options</span>
    <span className="text-[#b5bba8]">|</span>
    <span>Pan-India Service</span>
  </div>

</div>

         <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Pickup */}
            <div className="relative">
              <label className="text-sm font-bold text-[#17251b]">
                Pickup Location
              </label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup city"
                autoComplete="off"
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800] focus:ring-4 focus:ring-[#386800]/10"
              />

              {pickup && pickupSuggestions.length > 0 &&
                !locations.some((city) => city.toLowerCase() === pickup.trim().toLowerCase()) && (
                  <div className="absolute left-0 top-full z-30 mt-1 w-full overflow-hidden rounded-xl border border-[#dfe4d5] bg-white shadow-xl">
                    {pickupSuggestions.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setPickup(city)}
                        className="block w-full px-4 py-3 text-left text-sm hover:bg-[#f0f4e8]"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            {/* Delivery */}
            <div className="relative">
              <label className="text-sm font-bold text-[#17251b]">
                Delivery Location
              </label>
              <input
                type="text"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                placeholder="Enter delivery city"
                autoComplete="off"
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800] focus:ring-4 focus:ring-[#386800]/10"
              />

              {delivery && deliverySuggestions.length > 0 &&
                !locations.some((city) => city.toLowerCase() === delivery.trim().toLowerCase()) && (
                  <div className="absolute left-0 top-full z-30 mt-1 w-full overflow-hidden rounded-xl border border-[#dfe4d5] bg-white shadow-xl">
                    {deliverySuggestions.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setDelivery(city)}
                        className="block w-full px-4 py-3 text-left text-sm hover:bg-[#f0f4e8]"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            {/* Truck */}
            <div>
              <label className="text-sm font-bold text-[#17251b]">
                Truck Type
              </label>
              <select
                value={truck}
                onChange={(e) => setTruck(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800]"
              >
                <option value="">Choose truck type</option>
                {truckTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            {/* Name */}
            <div>
              <label className="text-sm font-bold text-[#17251b]">
                Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800]"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-bold text-[#17251b]">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="10-digit mobile number"
                maxLength={10}
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800]"
              />
            </div>

            {/* Load type */}
            <div>
              <label className="text-sm font-bold text-[#17251b]">
                Load Type
              </label>
              <select
                value={loadType}
                onChange={(e) => setLoadType(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800]"
              >
                <option value="">Select load type</option>
                <option value="Full Truck Load">Full Truck Load</option>
                <option value="Part Load">Part Load</option>
                <option value="Packers & Movers">Packers & Movers</option>
                <option value="Furniture">Furniture</option>
                <option value="Industrial">Industrial</option>
                <option value="Fruits & Vegetables">Fruits & Vegetables</option>
                <option value="Commercial Goods">Commercial Goods</option>
                <option value="Local Delivery">Local Delivery</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="text-sm font-bold text-[#17251b]">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#dfe4d5] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#386800]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={checkAvailability}
            disabled={submitting}
            className="mt-6 w-full rounded-xl bg-[#386800] px-6 py-4 text-base font-black text-white shadow-md transition hover:bg-[#254800] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-64"
          >
            {submitting ? "Submitting..." : "Find My Truck →"}
          </button>

          {message && (
            <div className="mt-4 rounded-xl border border-[#cbd9b9] bg-[#f0f4e8] p-4 text-sm font-semibold text-[#254800]">
              {message}
            </div>
          )}

          <p className="mt-4 text-sm text-[#687366]">
            Prefer to call?{" "}
            <a href="tel:+919019499448" className="font-black text-[#386800]">
              90194 99448
            </a>
          </p>
        </div>
      </section>

      
      {/* Truck types */}
      <section id="trucks" className="bg-[#f8f7ef] px-5 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-black uppercase tracking-widest text-[#386800]">
                OUR TRUCKS
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Truck Types & Details
              </h2>
            </div>
            <p className="text-sm text-[#687366]">
              Choose a truck to continue with your booking.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {truckTypes.map((item, index) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl border border-[#e2e0d5] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-28 items-center justify-center rounded-xl bg-[#f5f5eb]">
                  <span className="text-6xl" role="img" aria-label="Truck">
                    🚚
                  </span>
                </div>

                <h3 className="mt-4 min-h-12 text-center text-base font-black">
                  {item}
                </h3>

                <p className="text-center text-xs text-[#687366]">
                  Select this vehicle for your transport requirement
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setTruck(item);
                    setMessage("");
                    document.getElementById("book")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }}
                  className="mt-4 w-full rounded-xl bg-[#b5ff00] px-4 py-3 text-sm font-black text-[#081020] transition hover:bg-[#386800] hover:text-white"
                >
                  Get Price & Book →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Find loads */}
      <section id="loads" className="bg-[#e8e8d8] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl rounded-3xl bg-[#081020] px-6 py-12 text-center text-white sm:px-12">
          <p className="font-black uppercase tracking-widest text-[#b5ff00]">
            FOR TRUCK OWNERS
          </p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Have a truck? Find your next load.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#e8e8d8]">
            Explore available load opportunities and connect with transport
            requirements that match your vehicle and route.
          </p>
          <Link
            href="/truck-owner#load-search"
            className="mt-8 inline-flex rounded-xl bg-[#b5ff00] px-7 py-4 font-black text-[#081020] transition hover:bg-[#a5ed00]"
          >
            Find Available Loads →
          </Link>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#fdfdf6] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              OUR SERVICES
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Transport solutions for every requirement
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
              Explore LOADZY transport options for household, commercial,
              industrial and business shipments.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-[#dfe4d5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-3xl">{service.icon}</div>
                <h3 className="mt-4 text-lg font-black">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#687366]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="inline-flex rounded-xl bg-[#386800] px-7 py-4 font-bold text-white transition hover:bg-[#254800]"
            >
              Explore All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Why LOADZY */}
      <section className="bg-[#e8e8d8] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-black uppercase tracking-widest text-[#386800]">
            WHY CHOOSE LOADZY
          </p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Transport made simple
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
            LOADZY helps load owners find suitable trucks and truck owners
            explore available transport opportunities.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["🚚", "Multiple Truck Options", "Explore different truck options for your shipment."],
              ["📍", "Route Connections", "Explore transport routes between cities and states."],
              ["📦", "Different Load Types", "Submit requirements for different kinds of goods."],
              ["⚡", "Simple Booking", "Send your transport request through the booking form."],
            ].map(([icon, title, description]) => (
              <div
                key={title}
                className="rounded-2xl border border-[#dfe4d5] bg-[#fdfdf6] p-6 shadow-sm"
              >
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#687366]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="bg-[#fdfdf6] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              LOADZY ROUTES
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Explore Truck Transport Routes
            </h2>
            <p className="mx-auto mt-4 max-w-3xl leading-8 text-[#687366]">
              Find truck transport routes across Tamil Nadu, Karnataka,
              Kerala, Andhra Pradesh and Telangana, along with connections
              to major cities throughout India.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Tamil Nadu", "/tamil-nadu", "📍"],
              ["Karnataka", "/karnataka", "🚚"],
              ["Kerala", "/kerala", "🚚"],
              ["Andhra Pradesh", "/andhra-pradesh", "📦"],
              ["Telangana", "/telangana", "🚚"],
            ].map(([name, href, icon]) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-[#dfe4d5] bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-3xl">{icon}</div>
                <h3 className="mt-4 font-black">{name}</h3>
                <p className="mt-2 text-sm font-bold text-[#386800]">
                  Explore Routes →
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              POPULAR ROUTES
            </p>
            <h3 className="mt-3 text-2xl font-black">
              Major Truck Routes Across India
            </h3>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularRoutes.map(([name, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-[#dfe4d5] bg-white p-5 font-black shadow-sm transition hover:-translate-y-1 hover:border-[#386800]"
              >
                🚚 {name}
                <span className="mt-2 block text-sm font-bold text-[#386800]">
                  View Route →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/routes"
              className="inline-flex rounded-xl bg-[#b5ff00] px-8 py-4 font-black text-[#081020] transition hover:bg-[#a5ed00]"
            >
              Explore All LOADZY Routes →
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#081020] px-6 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-black uppercase tracking-widest text-[#b5ff00]">
            ABOUT LOADZY
          </p>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            Your load. Our responsibility.
          </h2>
          <p className="mt-6 text-base leading-8 text-[#e8e8d8]">
            LOADZY helps load owners and truck owners connect, making
            transportation simpler through truck booking, load discovery
            and transport route information.
          </p>
          <button
            type="button"
            onClick={bookNow}
            className="mt-8 rounded-xl bg-[#b5ff00] px-8 py-4 font-black text-[#081020] transition hover:bg-[#a5ed00]"
          >
            Contact LOADZY
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#e8e8d8] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              How can LOADZY help you?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
              Find answers about truck booking, transport costs, truck types
              and load discovery.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {[
              ["How do I book a truck with LOADZY?", "Enter your pickup location, delivery location, load type, truck type and pickup date in the booking form. Submit your request and LOADZY will receive your booking details."],
              ["How much does truck transport cost?", "Transport charges depend on the route, truck type, load type, pickup date and availability. Contact LOADZY for a price based on your requirement."],
              ["Which truck should I choose for my load?", "The right truck depends on the size, weight and type of your goods. Explore the available truck options and contact LOADZY if you need help choosing."],
              ["Does LOADZY provide part-load transport?", "LOADZY supports part-load and full-load transport requirements, depending on the route and available trucks."],
              ["Can I use LOADZY for household shifting?", "You can submit household shifting and packers and movers requirements through the booking form."],
              ["How does Find My Truck work?", "Submit your pickup, delivery, load and truck requirements. LOADZY receives your booking request and can follow up with you."],
              ["Can I find available loads on LOADZY?", "Truck owners can visit the Find Loads section to explore available load opportunities on the platform."],
              ["Does LOADZY offer return-load options?", "Truck owners can explore available load opportunities for their routes, subject to availability."],
            ].map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-[#dfe4d5] bg-[#fdfdf6] p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-bold text-[#081020]">
                  {question}
                  <span className="float-right text-[#386800] transition group-open:rotate-180">
                    ↓
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-[#687366]">{answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-[#687366]">Still have a question?</p>
            <button
              type="button"
              onClick={bookNow}
              className="mt-4 rounded-xl bg-[#386800] px-7 py-3 font-bold text-white transition hover:bg-[#254800]"
            >
              Contact LOADZY →
            </button>
          </div>
        </div>
      </section>

      {/* Customer reviews */}
      <section className="bg-[#fdfdf6] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              CUSTOMER REVIEWS
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              What our customers say
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
              Customer reviews shared with LOADZY.
            </p>
          </div>

          {reviews.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-2xl border border-[#dfe4d5] bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="font-black">{review.customer_name}</div>
                    <div className="text-[#386800]">
                      {"★".repeat(Math.max(0, Math.min(5, review.rating)))}
                    </div>
                  </div>
                  <p className="mt-4 leading-7 text-[#687366]">
                    {review.review}
                  </p>
                  <div className="mt-5 text-sm font-semibold text-[#687366]">
                    LOADZY Customer
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#dfe4d5] bg-white p-8 text-center">
              <div className="text-4xl">⭐</div>
              <h3 className="mt-4 text-xl font-black">
                Be the first to review LOADZY
              </h3>
              <p className="mt-2 text-[#687366]">
                Share your experience with LOADZY.
              </p>
            </div>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/reviews"
              className="rounded-xl bg-[#386800] px-7 py-3 font-bold text-white transition hover:bg-[#254800]"
            >
              View All Reviews →
            </Link>
            <Link
              href="/reviews/submit"
              className="rounded-xl bg-[#b5ff00] px-7 py-3 font-bold text-[#081020] transition hover:bg-[#a5ed00]"
            >
              Share Your Experience →
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile app */}
      <section className="bg-[#e8e8d8] px-5 py-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-3xl bg-[#081020] p-8 text-white md:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-black uppercase tracking-widest text-[#b5ff00]">
              LOADZY MOBILE APP
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
              Manage your transport from your phone.
            </h2>
            <p className="mt-5 leading-8 text-[#e8e8d8]">
              Explore the LOADZY mobile app experience for booking trucks,
              finding loads and staying connected with transport services.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/mobile-app#customer-app"
                className="rounded-xl bg-[#b5ff00] px-6 py-4 font-black text-[#081020] transition hover:bg-[#a5ed00]"
              >
                Customer App →
              </Link>
              <Link
                href="/mobile-app#driver-app"
                className="rounded-xl border border-white/30 px-6 py-4 font-black text-white transition hover:bg-white/10"
              >
                Driver App →
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-white/20 bg-white/10 p-5">
              <div className="rounded-[1.5rem] bg-[#fdfdf6] p-7 text-[#081020] shadow-xl">
                <img
                  src="/loadzy-logo-new.png"
                  alt="LOADZY logo"
                  className="mx-auto h-16 w-auto object-contain"
                />
                <h3 className="mt-5 text-center text-2xl font-black">
                  Move. Connect. Deliver.
                </h3>
                <div className="mt-7 grid gap-3">
                  <div className="rounded-xl bg-[#e8e8d8] p-4 font-bold">📦 Book a Truck</div>
                  <div className="rounded-xl bg-[#e8e8d8] p-4 font-bold">🔎 Find a Load</div>
                  <div className="rounded-xl bg-[#e8e8d8] p-4 font-bold">📍 Track Shipment</div>
                </div>
                <Link
                  href="/mobile-app"
                  className="mt-5 block rounded-xl bg-[#386800] p-4 text-center font-black text-white"
                >
                  Explore Mobile App →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transport guides */}
      <section className="bg-[#fdfdf6] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#386800]">
              LOADZY TRANSPORT GUIDES
            </p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Truck & Transport Information
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#687366]">
              Learn about truck types, transport charges, freight pricing
              and choosing the right truck for your load.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["/truck-guide", "Truck Information Guide", "Learn about truck types, capacity, dimensions, mileage and body types."],
              ["/truck-transport-charges-tamil-nadu", "Truck Transport Charges in Tamil Nadu", "Understand how route and vehicle requirements affect transport charges."],
              ["/how-truck-freight-prices-are-calculated", "How Truck Freight Prices Are Calculated", "Learn about distance, truck type, load size and route expenses."],
              ["/full-load-vs-part-load", "Full Load vs Part Load Transport", "Understand the difference between full-load and part-load transport."],
              ["/how-to-choose-the-right-truck", "How to Choose the Right Truck", "Learn how to select a truck based on your shipment requirements."],
              ["/house-shifting-truck-guide", "House Shifting Truck Guide", "Learn about truck options for household goods and furniture."],
            ].map(([href, title, description]) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-[#dfe4d5] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="text-xl font-black">{title} →</h3>
                <p className="mt-3 leading-7 text-[#687366]">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#081020] px-5 py-12 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <img
              src="/loadzy-logo-new.png"
              alt="LOADZY"
              className="h-14 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#e8e8d8]">
              Load it. Track it. Deliver it.
              Transport connections for businesses and truck owners.
            </p>
          </div>

          <div>
            <h3 className="font-black text-[#b5ff00]">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm text-[#e8e8d8]">
              <Link href="/services" className="hover:text-[#b5ff00]">Services</Link>
              <Link href="/routes" className="hover:text-[#b5ff00]">Transport Routes</Link>
              <Link href="/truck-rates" className="hover:text-[#b5ff00]">Truck Rates</Link>
              <Link href="/truck-owner" className="hover:text-[#b5ff00]">Find Loads</Link>
              <Link href="/track-shipment" className="hover:text-[#b5ff00]">Track Shipment</Link>
              <Link href="/mobile-app" className="hover:text-[#b5ff00]">Mobile App</Link>
            </div>
          </div>

          <div>
            <h3 className="font-black text-[#b5ff00]">Contact LOADZY</h3>
            <a
              href="tel:+919019499448"
              className="mt-4 block font-bold text-white hover:text-[#b5ff00]"
            >
              +91 90194 99448
            </a>
            <p className="mt-3 text-sm text-[#e8e8d8]">Tamil Nadu, India</p>
            <div className="mt-5 flex flex-wrap gap-4 text-sm text-[#e8e8d8]">
              <Link href="/privacy" className="hover:text-[#b5ff00]">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#b5ff00]">Terms & Conditions</Link>
              <Link href="/contact" className="hover:text-[#b5ff00]">Contact</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-sm text-[#aab3a4]">
          © {new Date().getFullYear()} LOADZY. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
