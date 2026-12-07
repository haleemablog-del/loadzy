"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "./lib/supabase";
import { ShieldCheck, BadgeCheck, Zap, Headset } from "lucide-react";

const locations = [
  "Chennai", "Bangalore", "Bengaluru", "Coimbatore", "Salem",
  "Madurai", "Tirupattur", "Vaniyambadi", "Vellore", "Hosur",
  "Krishnagiri", "Tirunelveli", "Trichy", "Erode", "Tiruppur",
  "Dharmapuri", "Kanchipuram", "Thanjavur", "Dindigul",
  "Pondicherry", "Hyderabad", "Mumbai", "Delhi", "Pune",
  "Kolkata", "Ahmedabad",
];

const truckTypes = [
  "Tata Ace",
  "7FT Truck",
  "10FT Truck",
  "14FT Truck",
  "17FT Truck",
  "20FT Truck",
  "22FT Truck",
  "24FT Truck",
  "32FT Truck",
  "Multi-Axle Truck",
];


const closedTrucks = [
  { name: "7FT Closed Body", image: "7ft-closed.png" },
  { name: "8FT Closed Body", image: "8ft-closed.png" },
  { name: "9FT Closed Body", image: "9ft-closed.png" },
  { name: "10FT Closed Body", image: "10ft-closed.png" },
 { name: "Tata 407 Closed Body", image: "tata-407-closed.png" },
  { name: "14FT Closed Body", image: "14ft-closed.png" },
  { name: "17FT Closed Body", image: "17ft-closed.png" },
  { name: "20FT Closed Body", image: "20ft-closed.png" },
  { name: "22FT Closed Body", image: "22ft-closed.png" },
  { name: "24FT Closed Body", image: "24ft-closed.png" },
  { name: "32FT SXL Closed Body", image: "32ft-sxl-closed.png" },
  { name: "32FT MXL Closed Body", image: "32ft-mxl-closed.png" },
];

const openTrucks = [
  { name: "7FT Open Body", image: "7ft-open.png" },
  { name: "8FT Open Body", image: "8ft-open.png" },
  { name: "9FT Open Body", image: "9ft-open.png" },
  { name: "10FT Open Body", image: "10ft-open.png" },
  { name: "12FT Open Body", image: "12ft-open.png" },
  { name: "17FT Open Body", image: "17ft-open.png" },
  { name: "20FT Open Body", image: "20ft-open.png" },
  { name: "22FT Open Body", image: "22ft-open.png" },
  { name: "24FT Open Body", image: "24ft-open.png" },
  { name: "10 Wheeler Open Body", image: "10-wheeler-open.png" },
  { name: "14 Wheeler Open Body", image: "14-wheeler-open.png" },
  { name: "Tata 407 Open Body", image: "tata-407-open.png" },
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
    description: "Dedicated truck transport for complete and large shipments.",
    href: "/full-load",
  },
  {
    icon: "📦",
    title: "Part Load (LTL)",
    description: "Cost-effective transport for smaller and shared shipments.",
    href: "/part-load",
  },
  {
    icon: "🏠",
    title: "Packers & Movers",
    description: "House shifting, household goods and relocation transport.",
    href: "/packers-movers",
  },
  {
    icon: "🛋️",
    title: "Household Goods Transport",
    description: "Furniture, appliances and household goods transportation.",
    href: "/house-shifting",
  },
  {
    icon: "🏭",
    title: "Commercial Transport",
    description: "Goods transportation for traders, businesses and companies.",
    href: "/commercial-transport",
  },
  {
    icon: "🏗️",
    title: "Industrial Transport",
    description: "Transport for factories, machinery, equipment and industrial goods.",
    href: "/industrial-transport",
  },
  {
    icon: "🥬",
    title: "Fruits & Vegetables Transport",
    description: "Truck transport for fruits, vegetables and agricultural produce.",
    href: "/fruits-vegetables",
  },
  {
    icon: "🌾",
    title: "Agricultural Goods Transport",
    description: "Transport for grains, seeds, fertilizers and farm products.",
    href: "/services/agricultural-transport",
  },
  {
    icon: "🏗️",
    title: "Construction Material Transport",
    description: "Transport cement, steel, tiles and other construction materials.",
    href: "/services/construction-material-transport",
  },
  {
    icon: "⚙️",
    title: "Machinery & Equipment Transport",
    description: "Heavy and commercial transport for machinery and equipment.",
    href: "/services/machinery-transport",
  },
  {
    icon: "🏢",
    title: "Plant to Plant Transport",
    description: "Move goods and materials between manufacturing facilities.",
    href: "/services/plant-to-plant-transport",
  },
  {
    icon: "🏬",
    title: "Warehouse Transport",
    description: "Warehouse-to-warehouse and warehouse distribution transport.",
    href: "/services/warehouse-transport",
  },
  {
    icon: "🏪",
    title: "Market & Wholesale Goods Transport",
    description: "Transport for wholesalers, markets, traders and distributors.",
    href: "/services/market-goods-transport",
  },
  {
    icon: "🛒",
    title: "FMCG & Consumer Goods Transport",
    description: "Reliable transportation for FMCG, retail and consumer products.",
    href: "/services/fmcg-transport",
  },
  {
    icon: "📦",
    title: "E-Commerce Goods Transport",
    description: "Transport for e-commerce orders, warehouses and distribution.",
    href: "/services/ecommerce-transport",
  },
  {
    icon: "🔄",
    title: "Reverse Logistics",
    description: "Return goods, reverse movement and recovery logistics.",
    href: "/services/reverse-logistics",
  },
  {
    icon: "↩️",
    title: "Return Load Transport",
    description: "Find and manage return-load transportation opportunities.",
    href: "/services/return-load-transport",
  },
  {
    icon: "🛣️",
    title: "Intercity Transport",
    description: "Goods transportation between cities across India.",
    href: "/services/intercity-transport",
  },
  {
    icon: "🇮🇳",
    title: "Interstate Goods Transport",
    description: "Transport goods between states with pan-India coverage.",
    href: "/services/interstate-transport",
  },
  {
    icon: "🌐",
    title: "Pan India Transport",
    description: "Truck and goods transportation services across India.",
    href: "/services/pan-india-transport",
  },
  {
    icon: "🚛",
    title: "Mini Truck & Tata Ace",
    description: "Small truck, Tata Ace and pickup transport for local loads.",
    href: "/services/mini-truck-transport",
  },
  {
    icon: "🛺",
    title: "Ape Auto Transport",
    description: "Small goods vehicle transport for local deliveries.",
    href: "/ape-auto",
  },
  {
    icon: "🚲",
    title: "Bike & Small Parcel Delivery",
    description: "Local parcel and small goods delivery services.",
    href: "/services/local-parcel-delivery",
  },
  {
    icon: "🎪",
    title: "Exhibition Goods Transport",
    description: "Transport exhibition materials, displays and event goods.",
    href: "/services/exhibition-transport",
  },
  {
    icon: "🎪",
    title: "Event Logistics",
    description: "Transportation support for events, exhibitions and functions.",
    href: "/services/event-logistics",
  },
  {
    icon: "🏭",
    title: "Plant Relocation Transport",
    description: "Transport support for factory and plant relocation.",
    href: "/services/plant-relocation-transport",
  },
  {
    icon: "🚚",
    title: "Empty Return Load",
    description: "Transport solutions for empty-return and backhaul movements.",
    href: "/services/empty-return-load",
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
  const [showBookingDetails, setShowBookingDetails] = useState(false);
  const [truckBodyType, setTruckBodyType] = useState("closed");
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
  <main className="min-h-screen w-full overflow-x-hidden bg-[#F5F2E8] text-[#081020]">






{/* LOADZY PROFESSIONAL LAUNCH STRIP */}
<section className="w-full border-b border-slate-200 bg-white">
  <div className="mx-auto w-full max-w-7xl px-3 py-3 sm:px-5 lg:px-8">
</div>

{/* MOBILE LAYOUT */}
<div className="mx-auto grid w-full max-w-[340px] grid-cols-2 gap-x-2 gap-y-1 px-2 py-1 md:hidden">

  {/* BRAND */}
  <div className="col-span-2 flex items-center justify-center gap-3 border-b border-slate-200 pb-3">
    <img
      src="/loadzy-icon.png"
      alt="Loadzy Truck Logo"
      className="h-11 w-16 object-contain"
    />
    <div>
      <p className="text-2xl font-black text-[#08172D]">
        Load<span className="text-[#80D900]">zy</span>
      </p>
      <p className="text-xs font-semibold text-slate-600">
        Logistics Made Simple
      </p>
    </div>
  </div>

  {/* SOFT LAUNCH */}
  <div className="flex items-center justify-center gap-2">
    <span className="text-2xl">📣</span>
    <div>
      <p className="rounded bg-[#07552B] px-2 py-1 text-xs font-bold text-white">App Now in</p>
      <p className="text-base font-black italic text-[#70C900]">Soft Launch</p>
    </div>
  </div>

  {/* REGISTRATION */}
  <div className="flex items-center justify-center gap-2">
    <span className="text-2xl">🚚</span>
    <div>
      <p className="text-xs font-extrabold text-[#08172D]">Truck Registration</p>
      <p className="text-xs font-bold text-[#168B26]">Is Now Started! ✓</p>
    </div>
  </div>

  {/* DIRECT LOADS */}
  <div className="flex items-center justify-center gap-2">
    <span className="text-2xl">📦</span>
    <div>
      <p className="text-sm font-extrabold text-[#08172D]">Direct Loads</p>
      <p className="text-xs font-bold text-[#65A900]">No Commission</p>
    </div>
  </div>

  {/* LAUNCH DATE */}
  <div className="flex items-center justify-center gap-2">
    <span className="text-2xl">📅</span>
    <div>
      <p className="text-xs font-bold text-[#08172D]">Full App Launch</p>
      <p className="text-base font-black italic text-[#07552B]">January 2027</p>
    </div>
  </div>

  {/* REGISTER BUTTON */}
  <a
    href="https://play.google.com/store/apps/details?id=com.loadzy.app"
    target="_blank"
    rel="noopener noreferrer"
    className="col-span-2 flex min-h-12 items-center justify-center rounded-full border-2 border-[#83D900] bg-[#07552B] px-4 py-3 text-sm font-extrabold text-white"
  >
    Register Your Truck Now →
  </a>
</div>

    {/* DESKTOP LAYOUT */}
    <div className="hidden min-h-[88px] items-center justify-between gap-4 md:flex">

      <div className="flex shrink-0 items-center gap-3">
        <img
          src="/loadzy-icon.png"
          alt="Loadzy Truck Logo"
          className="h-12 w-[76px] object-contain"
        />
        <div>
          <p className="text-2xl font-black text-[#08172D]">
            Load<span className="text-[#80D900]">zy</span>
          </p>
          <p className="whitespace-nowrap text-[10px] font-semibold text-slate-600">
            Logistics Made Simple
          </p>
        </div>
        <div className="hidden border-l border-slate-300 pl-3 lg:block">
          <p className="whitespace-nowrap text-xs font-extrabold text-[#08172D]">
            Direct Loads
          </p>
          <p className="whitespace-nowrap text-xs font-bold text-[#65A900]">
            No Commission
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="text-3xl">📣</span>
        <div>
          <p className="whitespace-nowrap rounded-md bg-[#07552B] px-3 py-1 text-sm font-bold text-white">
            App Now in
          </p>
          <p className="mt-1 whitespace-nowrap text-xl font-black italic text-[#70C900]">
            Soft Launch
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="text-3xl">🚚</span>
        <div>
          <p className="whitespace-nowrap text-sm font-extrabold text-[#08172D]">
            Truck Registration
          </p>
          <p className="mt-1 whitespace-nowrap rounded-full bg-[#168B26] px-3 py-1 text-sm font-bold text-white">
            Is Now Started! ✓
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="text-3xl">📅</span>
        <div>
          <p className="whitespace-nowrap text-xs font-bold text-[#08172D]">
            Full App Launch in
          </p>
          <p className="whitespace-nowrap text-xl font-black italic text-[#07552B]">
            January 2027
          </p>
        </div>
      </div>

      <a
        href="https://play.google.com/store/apps/details?id=com.loadzy.app"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 rounded-full border-[3px] border-[#83D900] bg-[#07552B] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#0A7138]"
      >
        Register Your Truck Now →
      </a>

    </div>
</section>



{/* Navigation */}
<nav className="sticky top-0 z-50 border-b border-white/10 bg-[#081020] text-white shadow-lg">
<div className="mx-auto flex w-full max-w-none items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:gap-8 lg:px-14 lg:py-5">
    {/* LOADZY Brand */}
    <Link href="/" className="flex shrink-0 items-center gap-5">
      <img
        src="/loadzy-icon.png"
        alt="LOADZY truck logo"
className="h-10 w-auto object-contain sm:h-12 md:h-20"
      />
      <div className="leading-tight">
        <div className="whitespace-nowrap text-2xl font-black tracking-tight text-white sm:text-3xl md:text-5xl">
          Load<span className="text-[#b5ff00]">zy</span>
        </div>
        <p className="mt-1 whitespace-nowrap text-[9px] font-bold text-[#EEEBDD] sm:text-xs md:text-sm">
          Logistics Made Simple
        </p>
      </div>
    </Link>

    {/* Desktop Navigation */}
    <div className="hidden flex-1 items-center justify-evenly gap-5 px-8 xl:flex">
      <Link href="/" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">Home</Link>
      <Link href="/services" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">Services</Link>
      <a href="#trucks" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">Truck Types</a>
      <Link href="/routes" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">Routes</Link>
      <Link href="/truck-rates" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">Pricing</Link>
      <Link href="/about" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">About Us</Link>
      <a href="#faq" className="whitespace-nowrap px-2 py-3 text-base font-bold hover:text-[#b5ff00]">FAQ</a>

<Link href="/reviews" className="whitespace-nowrap hover:text-[#B5FF00]">
  Reviews
</Link>
<Link href="/mobile-app" className="whitespace-nowrap hover:text-[#B5FF00]">
  Mobile App
</Link>

    </div>

    {/* Call Button and Mobile Menu */}
    <div className="flex shrink-0 items-center gap-3">



<details className="relative xl:hidden">
  <summary className="cursor-pointer list-none rounded-xl border border-white/30 px-4 py-3 font-bold">
    ☰ Menu
  </summary>

  <div className="absolute right-4 top-full mt-3 w-[calc(100vw-2rem)] max-w-64 max-h-[75vh] overflow-y-auto rounded-2xl bg-[#FFFCF5] p-3 text-[#081020] shadow-xl">

    {/* Call LOADZY */}
    <a
      href="tel:+919019499448"
      className="mb-2 flex w-full items-center justify-center rounded-xl bg-[#b5ff00] px-4 py-3 text-sm font-black !text-[#081020] shadow-md transition hover:bg-white"
    >
      Call LOADZY
    </a>

    {/* Mobile Menu Links */}
    <div className="flex flex-col gap-1 text-sm font-bold">
      <Link
        href="/"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Home
      </Link>

      <Link
        href="/services"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Services
      </Link>

      <a
        href="#trucks"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Truck Types
      </a>

      <Link
        href="/routes"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Routes
      </Link>

      <Link
        href="/truck-rates"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Pricing
      </Link>

      <Link
        href="/about"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        About Us
      </Link>

      <a
        href="#faq"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        FAQ
      </a>

      <Link
        href="/reviews"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Reviews
      </Link>

      <Link
        href="/mobile-app"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Mobile App
      </Link>

      <Link
        href="/track-shipment"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Track Shipment
      </Link>

      <Link
        href="/contact"
        className="rounded-lg px-4 py-3 hover:bg-[#EEEBDD]"
      >
        Contact
      </Link>
    </div>
  </div>
</details>
    </div>
  </div>
</nav>
{/* Hero */}
<section
  className="loadzy-hero relative flex min-h-[560px] items-center overflow-hidden bg-[#081020] text-white sm:min-h-[640px]"
>
  {/* Exact LOADZY branded image */}
  <img
    src="/loadzy-hero-branded.png"
    alt="LOADZY truck logistics"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark overlay */}
  <div className="absolute inset-0 bg-[#081020]/25" />

  {/* Hero content */}
  <div className="relative z-10 w-full px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
    <div className="ml-0 max-w-2xl">
      <span className="inline-flex rounded-full border border-[#b5ff00]/50 bg-[#081020]/40 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#b5ff00]">
        Logistics made simple
      </span>

      <h1 className="mt-6 text-4xl font-black leading-tight sm:text-6xl lg:text-6xl">
        Book Trucks & Transport Goods
        <span className="block text-[#b5ff00]">
          Anywhere in India
        </span>
      </h1>

      <p className="mt-5 max-w-xl text-base leading-7 text-white sm:text-lg">
Book trucks online for goods transport, freight, part load, full
load, commercial transport and house shifting across India.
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

{/* Booking Form */}
<section
  id="book"
  className="relative z-20 -mt-20 px-4 pb-12 sm:px-6"
>
  <div className="mx-auto w-full max-w-5xl rounded-2xl border border-[#E4E0D4] bg-[#FFFCF5] p-4 shadow-xl sm:p-5">

    {/* Tabs and benefits */}
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E0D4] pb-4">
      <div className="flex flex-wrap gap-3">
        <a
          href="#book"
          className="inline-flex items-center gap-3 rounded-xl bg-[#245900] px-6 py-3 font-black text-white shadow-md"
        >
          🚚 Book a Truck
        </a>

        <Link
          href="/truck-owner#load-search"
          className="inline-flex items-center gap-3 rounded-xl border border-[#DED9CF] bg-white px-6 py-3 font-black text-[#081020] transition hover:border-[#245900]"
        >
          📦 Book a Load
        </Link>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl bg-[#F0F4DF] px-4 py-3 text-xs font-bold text-[#081020]">
        <span className="text-lg">⚡</span>
        <span>Get Instant Price</span>
        <span className="text-[#B5BBA8]">|</span>
        <span>Multiple Truck Options</span>
        <span className="text-[#B5BBA8]">|</span>
        <span className="text-xl">🇮🇳</span>
      </div>
    </div>

    {/* Main booking row */}
    <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_1fr_1fr_0.9fr]">

      {/* Pickup */}
      <div className="relative">
        <label className="mb-2 block text-sm font-bold text-[#081020]">
          📍 From (Pickup Location)
        </label>

        <input
          type="text"
          value={pickup}
          onChange={(e) => setPickup(e.target.value)}
          placeholder="Enter pickup city"
          autoComplete="off"
          className="w-full rounded-xl border border-[#DED9CF] bg-white px-3 py-3.5 text-sm font-semibold text-[#081020] outline-none focus:border-[#245900] focus:ring-4 focus:ring-[#245900]/10"
        />

        {pickup && pickupSuggestions.length > 0 &&
          !locations.some((city) => city.toLowerCase() === pickup.trim().toLowerCase()) && (
            <div className="absolute left-0 top-full z-40 mt-1 w-full overflow-hidden rounded-xl border border-[#E4E0D4] bg-white shadow-xl">
              {pickupSuggestions.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setPickup(city)}
                  className="block w-full px-4 py-3 text-left text-sm hover:bg-[#F0F4E8]"
                >
                  {city}
                </button>
              ))}
            </div>
          )}
      </div>

      {/* Delivery */}
      <div className="relative">
        <label className="mb-2 block text-sm font-bold text-[#081020]">
          📍 To (Delivery Location)
        </label>

        <input
          type="text"
          value={delivery}
          onChange={(e) => setDelivery(e.target.value)}
          placeholder="Enter delivery city"
          autoComplete="off"
          className="w-full rounded-xl border border-[#DED9CF] bg-white px-3 py-3.5 text-sm font-semibold text-[#081020] outline-none focus:border-[#245900] focus:ring-4 focus:ring-[#245900]/10"
        />

        {delivery && deliverySuggestions.length > 0 &&
          !locations.some((city) => city.toLowerCase() === delivery.trim().toLowerCase()) && (
            <div className="absolute left-0 top-full z-40 mt-1 w-full overflow-hidden rounded-xl border border-[#E4E0D4] bg-white shadow-xl">
              {deliverySuggestions.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setDelivery(city)}
                  className="block w-full px-4 py-3 text-left text-sm hover:bg-[#F0F4E8]"
                >
                  {city}
                </button>
              ))}
            </div>
          )}
      </div>

      {/* Truck Type */}
      <div>
        <label className="mb-2 block text-sm font-bold text-[#081020]">
          🚚 Truck Type
        </label>

        <select
          value={truck}
          onChange={(e) => setTruck(e.target.value)}
          className="w-full rounded-xl border border-[#DED9CF] bg-white px-3 py-3.5 text-sm font-bold text-[#081020] outline-none focus:border-[#245900]"
        >
          <option value="">Choose truck type</option>
          {truckTypes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Get Price button */}
      <div className="flex items-end">
        <button
          type="button"
          onClick={() => {
            setShowBookingDetails(true);
            setMessage("");
          }}
          className="w-full rounded-xl bg-[#B5FF00] px-3 py-3.5 text-sm font-black text-[#081020] shadow-md transition hover:bg-[#A5ED00] hover:shadow-lg"
        >
          Get Price & Book →
        </button>
      </div>
    </div>

    {/* Additional details */}
    {showBookingDetails && (
      <div className="mt-5 border-t border-[#E4E0D4] pt-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-black text-[#081020]">
              Complete Your Booking
            </h3>
            <p className="mt-1 text-sm text-[#687366]">
              Enter your details to continue.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowBookingDetails(false)}
            className="text-sm font-bold text-[#245900] hover:underline"
          >
            Close ✕
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#081020]">
              Customer Name
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#DED9CF] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#245900]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#081020]">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              maxLength={10}
              className="w-full rounded-xl border border-[#DED9CF] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#245900]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#081020]">
              Load Type
            </label>
            <select
              value={loadType}
              onChange={(e) => setLoadType(e.target.value)}
              className="w-full rounded-xl border border-[#DED9CF] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#245900]"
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

          <div>
            <label className="mb-2 block text-sm font-bold text-[#081020]">
              Pickup Date
            </label>
            <input
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full rounded-xl border border-[#DED9CF] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#245900]"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={checkAvailability}
          disabled={submitting}
          className="mt-6 w-full rounded-xl bg-[#245900] px-6 py-4 text-base font-black text-white shadow-md transition hover:bg-[#1B4300] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-64"
        >
          {submitting ? "Submitting..." : "Continue Booking →"}
        </button>
      </div>
    )}

    {/* Messages */}
    {message && (
      <div className="mt-4 rounded-xl border border-[#CBD9B9] bg-[#F0F4E8] p-4 text-sm font-semibold text-[#1B4300]">
        {message}
      </div>
    )}

    {/* Footer */}
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D4] pt-4">
      <p className="text-sm text-[#687366]">
        Prefer to call?{" "}
        <a
          href="tel:+919019499448"
          className="font-black text-[#245900]"
        >
          90194 99448
        </a>
      </p>

      <p className="text-xs font-semibold text-[#687366]">
        Simple Booking • Pan-India Transport
      </p>
    </div>
  </div>
</section>

  {/* Truck Types */}
<section id="trucks" className="bg-[#F5F2E8] px-5 py-16 sm:px-6">
 <div className="mx-auto w-full max-w-none px-2 sm:px-4 lg:px-6">

   <div className="mb-8 flex flex-col items-center justify-center gap-3 text-center">
      <div>
        <p className="font-black uppercase tracking-widest text-[#245900]">
          OUR FLEET
        </p>
        <h2 className="mt-2 text-3xl font-black text-[#081020] sm:text-4xl">
          Explore Our Truck Types
        </h2>
      </div>
      <p className="text-sm text-[#687366]">
        Choose your vehicle for your transport requirement.
      </p>
    </div>

    {/* Truck category tabs */}
    <div className="mb-8 flex flex-wrap justify-center gap-3">
      <button
        type="button"
        onClick={() => setTruckBodyType("closed")}
        className={`rounded-xl px-7 py-3 font-black transition ${
          truckBodyType === "closed"
            ? "bg-[#245900] text-white shadow-md"
            : "border border-[#E4E0D4] bg-white text-[#081020] hover:border-[#245900]"
        }`}
      >
        Closed Body Trucks
      </button>

      <button
        type="button"
        onClick={() => setTruckBodyType("open")}
        className={`rounded-xl px-7 py-3 font-black transition ${
          truckBodyType === "open"
            ? "bg-[#245900] text-white shadow-md"
            : "border border-[#E4E0D4] bg-white text-[#081020] hover:border-[#245900]"
        }`}
      >
        Open Body Trucks
      </button>
    </div>

    {/* Vehicle cards */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {(truckBodyType === "closed" ? closedTrucks : openTrucks).map((item, index, trucks) => (
       <div
  key={item.name}
  className={`group flex flex-col overflow-hidden rounded-3xl border border-[#E4E0D4] bg-[#FFFCF5] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
    trucks.length % 7 !== 0 && index >= Math.floor(trucks.length / 7) * 7
      ? "xl:col-span-1"
      : ""
  }`}
>
          <div className="flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
            <img
              src={`/trucks/${truckBodyType}/${item.image}`}
              alt={`LOADZY ${item.name}`}
              className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <h3 className="mt-5 text-center text-lg font-black text-[#081020]">
            {item.name}
          </h3>

          <div className="mt-3 flex items-center justify-center gap-2 text-sm text-[#687366]">
            <span className="font-bold text-[#245900]">LOADZY</span>
            <span>•</span>
            <span>{truckBodyType === "closed" ? "Closed Cargo Body" : "Open Cargo Body"}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              setTruck(item.name);
              setMessage("");
              document.getElementById("book")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
            className="mt-5 w-full rounded-xl bg-[#B5FF00] px-4 py-3 font-black text-[#081020] transition hover:bg-[#245900] hover:text-white"
          >
            Select Truck →
          </button>
        </div>
      ))}
    </div>
  </div>
</section>



      {/* LOADZY Statistics */}
<section className="bg-[#F5F2E8] px-5 py-10 sm:px-6">
  <div className="mx-auto grid w-full max-w-none grid-cols-2 gap-5 rounded-3xl bg-[#081020] px-5 py-8 shadow-xl sm:grid-cols-4 sm:px-8">

    <div className="flex flex-col items-center justify-center text-center">
      <span className="text-3xl">🚚</span>
      <h3 className="mt-2 text-2xl font-black text-[#B5FF00] sm:text-3xl">
        70,000+
      </h3>
      <p className="mt-1 font-bold text-white">Verified Trucks</p>
    </div>

    <div className="flex flex-col items-center justify-center text-center">
      <span className="text-3xl">👥</span>
      <h3 className="mt-2 text-2xl font-black text-[#B5FF00] sm:text-3xl">
        20,000+
      </h3>
      <p className="mt-1 font-bold text-white">Happy Customers</p>
    </div>


<div className="flex flex-col items-center justify-center text-center">
  <img
    src="/india-flag.png"
    alt="Indian national flag"
    className="h-7 w-10 rounded-sm object-cover"
  />

  <h3 className="mt-2 text-2xl font-black text-[#B5FF00] sm:text-3xl">
    Pan-India
  </h3>

  <p className="mt-1 font-bold text-white">
    Network
  </p>
</div>


    <div className="flex flex-col items-center justify-center text-center">
      <span className="text-3xl">🛣️</span>
      <h3 className="mt-2 text-2xl font-black text-[#B5FF00] sm:text-3xl">
        10,000+
      </h3>
      <p className="mt-1 font-bold text-white">Popular Routes</p>
    </div>

  </div>
</section>




      {/* Services */}
      <section id="services" className="bg-[#f8f6ed] px-5 py-14 sm:px-6">
<div className="mx-auto w-full max-w-none px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
             <h2 className="text-3xl font-black text-[#081020] sm:text-4xl">
  Truck Transport & Logistics Services
</h2>
              <div className="mt-2 h-1.5 w-16 rounded-full bg-[#b5ff00]" />
            </div>
            <p className="text-sm text-[#687366]">
              Complete transport and logistics solutions for businesses and individuals.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">

{services.slice(0, 8).map((service) => (
  <Link
    key={service.title}
    href={service.href}
   className="group flex min-h-[150px] flex-col items-center justify-center rounded-2xl border-2 border-[#B8B09F] bg-[#FFFCF5] p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#245900] hover:shadow-xl"
  >
    <span className="text-4xl transition duration-300 group-hover:scale-110">
      {service.icon}
    </span>
    <span className="mt-4 text-sm font-black leading-tight text-[#081020]">
      {service.title}
    </span>
  </Link>
))}

          </div>

          <div className="mt-7 text-center">
  <Link
    href="/services"
    className="inline-flex rounded-full border border-[#386800] px-8 py-3 text-sm font-bold text-[#254800] ..."
  >
    Show All Services →
  </Link>
</div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="bg-[#FFFCF5] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#245900]">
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

       <div className="mt-10 text-center">
  <Link
    href="/states"
    className="inline-flex items-center justify-center rounded-xl bg-[#b5ff00] px-8 py-4 font-black text-[#081020] transition hover:bg-[#a5ed00]"
  >
    View All States & UTs →
  </Link>
</div>

<div className="mt-14 text-center">
            <p className="font-black uppercase tracking-widest text-[#245900]">
              POPULAR ROUTES
            </p>
            <h3 className="mt-3 text-2xl font-black">
  Major Truck Transport Routes Across India
</h3>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularRoutes.map(([name, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-2xl border border-[#E4E0D4] bg-white p-5 font-black shadow-sm transition hover:-translate-y-1 hover:border-[#245900]"
              >
                🚚 {name}
                <span className="mt-2 block text-sm font-bold text-[#245900]">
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




{/* Why Choose LOADZY */}
<section className="bg-[#F5F2E8] px-5 py-14 sm:px-8">
  <div className="mx-auto max-w-7xl">
    <div className="mb-7">
      <h2 className="text-3xl font-black text-[#081020]">
        Why Loadzy?
      </h2>
      <div className="mt-2 h-1.5 w-14 rounded-full bg-[#B5FF00]" />
      <p className="mt-2 text-sm text-[#687366]">
        A better, simpler and more reliable way to move goods.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {[
        {
          icon: <ShieldCheck size={42} strokeWidth={2.8} />,
          title: "No Commission",
          desc: "No hidden charges",
        },
        {
          icon: <BadgeCheck size={42} strokeWidth={2.8} />,
          title: "Verified Truck Owners",
          desc: "Connect with truck owners",
        },
        {
          icon: <Zap size={42} strokeWidth={2.8} />,
          title: "Instant Price & Booking",
          desc: "Quick booking process",
        },
        {
          icon: (
  <img
    src="/india-flag.png"
    alt="Indian Flag"
    className="h-10 w-10 object-contain"
  />
),
          title: "Pan-India Coverage",
          desc: "Transport across India",
        },
        {
          icon: <Headset size={42} strokeWidth={2.8} />,
          title: "Dedicated Support",
          desc: "Help when you need it",
        },
        {
          icon: <ShieldCheck size={42} strokeWidth={2.8} />,
          title: "Safe & Reliable",
          desc: "Reliable transport service",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="flex min-h-[135px] flex-col items-center justify-center rounded-2xl border-2 border-[#D8D2C1] bg-[#FFFCF5] px-3 py-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#245900] hover:shadow-md"
        >
          <div className="text-[#286B16]">{item.icon}</div>
          <h3 className="mt-2 text-sm font-black text-[#081020]">
            {item.title}
          </h3>
          <p className="mt-1 text-xs text-[#687366]">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>





{/* About */}
<section id="about" className="bg-[#FFFCF5] px-5 py-16 sm:px-8 lg:py-20">
  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">

    {/* Left: Person and truck image */}
    <div className="overflow-hidden rounded-3xl border border-[#E4E0D4] bg-white p-2 shadow-md">
      <img
        src="/loadzy-about.png"
        alt="LOADZY team member standing in front of a truck"
        className="h-[300px] w-full rounded-2xl object-cover sm:h-[400px]"
        loading="lazy"
      />
    </div>

    {/* Right: About content */}
    <div>
      <p className="font-black uppercase tracking-widest text-[#245900]">
        ABOUT LOADZY
      </p>

      <h2 className="mt-3 text-3xl font-black leading-tight text-[#081020] sm:text-4xl">
        Your load. Our responsibility.
      </h2>

      <p className="mt-5 text-base leading-8 text-[#687366]">
        LOADZY is a smart logistics platform that connects businesses and
        individuals with truck owners across India for safe, reliable and
        convenient transportation.
      </p>

      {/* Mission, Vision and Value */}
      <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E4E0D4] pt-7">

        <div className="text-center">
          <div className="text-3xl text-[#245900]">◎</div>
          <h3 className="mt-2 font-black text-[#081020]">Our Mission</h3>
          <p className="mt-2 text-xs leading-5 text-[#687366] sm:text-sm">
            Simplify logistics for India
          </p>
        </div>

        <div className="text-center">
          <div className="text-3xl text-[#245900]">◉</div>
          <h3 className="mt-2 font-black text-[#081020]">Our Vision</h3>
          <p className="mt-2 text-xs leading-5 text-[#687366] sm:text-sm">
            Build a trusted transport network
          </p>
        </div>

        <div className="text-center">
          <div className="text-3xl text-[#245900]">◇</div>
          <h3 className="mt-2 font-black text-[#081020]">Our Value</h3>
          <p className="mt-2 text-xs leading-5 text-[#687366] sm:text-sm">
            Trust, transparency and efficiency
          </p>
        </div>

      </div>

      <button
        type="button"
        onClick={bookNow}
        className="mt-8 rounded-xl bg-[#B5FF00] px-8 py-4 font-black text-[#081020] transition hover:bg-[#245900] hover:text-white"
      >
        Contact LOADZY →
      </button>
    </div>

  </div>
</section>




     {/* Customer reviews */}
      <section className="bg-[#FFFCF5] px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-black uppercase tracking-widest text-[#245900]">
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
                  className="rounded-2xl border border-[#E4E0D4] bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="font-black">{review.customer_name}</div>
                    <div className="text-[#245900]">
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
            <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#E4E0D4] bg-white p-8 text-center">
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
              className="rounded-xl bg-[#245900] px-7 py-3 font-bold text-white transition hover:bg-[#1B4300]"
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

    {/* FAQ Cards */}
    {/* FAQ */}
<section id="faq" className="bg-[#F5F2E8] px-5 py-20 sm:px-8 lg:py-24">
  <div className="mx-auto max-w-7xl">

    {/* FAQ Heading */}
    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="inline-flex rounded-full bg-[#B5FF00]/20 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#245900]">
          LOADZY SUPPORT
        </p>
        <h2 className="mt-4 text-3xl font-black text-[#081020] sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 h-1.5 w-20 rounded-full bg-[#B5FF00]" />
      </div>

      <p className="max-w-md text-sm leading-7 text-[#687366] sm:text-base">
        Everything you need to know about truck booking, transport costs,
        truck types and finding loads with LOADZY.
      </p>
    </div>
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {[
        ["01", "How do I book a truck with LOADZY?", "Enter your pickup location, delivery location, load type, truck type and pickup date in the booking form. Submit your request and LOADZY will receive your booking details."],
        ["02", "How much does truck transport cost?", "Transport charges depend on the route, truck type, load type, pickup date and availability. Contact LOADZY for a price based on your requirement."],
        ["03", "Which truck should I choose for my load?", "The right truck depends on the size, weight and type of your goods. Explore the available truck options and contact LOADZY if you need help choosing."],
        ["04", "Does LOADZY provide part-load transport?", "LOADZY supports part-load and full-load transport requirements, depending on the route and available trucks."],
        ["05", "Can I use LOADZY for household shifting?", "You can submit household shifting and packers and movers requirements through the booking form."],
        ["06", "How does Find My Truck work?", "Submit your pickup, delivery, load and truck requirements. LOADZY receives your booking request and can follow up with you."],
        ["07", "Can I find available loads on LOADZY?", "Truck owners can visit the Find Loads section to explore available load opportunities on the platform."],
        ["08", "Does LOADZY offer return-load options?", "Truck owners can explore available load opportunities for their routes, subject to availability."],
      ].map(([number, question, answer]) => (
        <details
          key={number}
          className="group rounded-2xl border-2 border-[#D8D4C7] bg-[#FFFCF5] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#245900] hover:shadow-lg open:border-[#245900] open:shadow-md sm:p-6"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#245900] text-sm font-black text-[#B5FF00]">
              {number}
            </span>

            <span className="flex-1 text-sm font-black leading-6 text-[#081020] sm:text-base">
              {question}
            </span>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B5FF00] text-lg font-black text-[#081020] transition-transform duration-300 group-open:rotate-180">
              ↓
            </span>
          </summary>

          <div className="ml-14 mt-5 border-t border-[#E4E0D4] pt-4">
            <p className="text-sm leading-7 text-[#687366]">
              {answer}
            </p>
          </div>
        </details>
      ))}
    </div>

    {/* Contact Banner */}
    <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#081020] px-7 py-9 text-center shadow-lg sm:px-10 md:flex-row md:text-left">
      <div>
        <p className="text-xl font-black text-white sm:text-2xl">
          Still have questions?
        </p>
        <p className="mt-2 text-sm text-[#D5D9CF]">
          Our team is ready to help with your transport requirements.
        </p>
      </div>

      <button
        type="button"
        onClick={bookNow}
        className="shrink-0 rounded-xl bg-[#B5FF00] px-8 py-4 font-black text-[#081020] transition hover:bg-white"
      >
        Contact LOADZY →
      </button>
    </div>

  </div>
</section>


{/* Mobile App */}
<section className="bg-[#EEEBDD] px-5 py-16 sm:px-6">
  <div className="relative mx-auto w-full max-w-[1600px] overflow-hidden rounded-[2rem] bg-[#081020] px-6 py-14 text-white shadow-xl sm:px-10 lg:px-16 xl:px-20">

    {/* Green decorative accents */}
    <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-80 rounded-full bg-[#245900]/70 blur-3xl" />
    <div className="pointer-events-none absolute -top-32 right-0 h-64 w-64 rounded-full bg-[#B5FF00]/10 blur-3xl" />

   <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_1.3fr_0.95fr] xl:gap-14">

      {/* LEFT: Phone mockups */}
      <div className="flex items-center justify-center gap-3 sm:gap-5">

        {/* First phone */}
        <div className="w-[145px] rotate-[-7deg] rounded-[2rem] border-[5px] border-[#343B4A] bg-[#101827] p-2 shadow-2xl sm:w-[175px]">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#FFFCF5] px-3 py-5 text-[#081020]">
            <div className="mx-auto mb-5 h-2 w-12 rounded-full bg-[#081020]" />
            <img
                src="/loadzy-icon.png"
              alt="LOADZY"
              className="mx-auto h-12 w-auto object-contain"
            />
            <h3 className="mt-4 text-center text-lg font-black">Loadzy</h3>
            <p className="mt-1 text-center text-[9px] text-[#687366]">
              Logistics Made Simple
            </p>
            <div className="mt-5 space-y-2">
              <div className="rounded-lg bg-[#EEEBDD] p-2 text-[10px] font-bold">📦 Book a Truck</div>
              <div className="rounded-lg bg-[#EEEBDD] p-2 text-[10px] font-bold">🔎 Find a Load</div>
              <div className="rounded-lg bg-[#EEEBDD] p-2 text-[10px] font-bold">📍 Track Shipment</div>
            </div>
          </div>
        </div>

        {/* Second phone */}
        <div className="w-[145px] rotate-[6deg] rounded-[2rem] border-[5px] border-[#343B4A] bg-[#101827] p-2 shadow-2xl sm:w-[175px]">
          <div className="overflow-hidden rounded-[1.5rem] bg-[#FFFCF5] px-3 py-5 text-[#081020]">
            <div className="mx-auto mb-5 h-2 w-12 rounded-full bg-[#081020]" />
            <h3 className="mt-3 text-center text-base font-black">My Shipments</h3>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#EEEBDD] p-3 text-center">
                <span className="text-xl">🚚</span>
                <p className="mt-2 text-[9px] font-bold">In Transit</p>
              </div>
              <div className="rounded-xl bg-[#EEEBDD] p-3 text-center">
                <span className="text-xl">📦</span>
                <p className="mt-2 text-[9px] font-bold">Load Posted</p>
              </div>
              <div className="rounded-xl bg-[#EEEBDD] p-3 text-center">
                <span className="text-xl">✅</span>
                <p className="mt-2 text-[9px] font-bold">Completed</p>
              </div>
              <div className="rounded-xl bg-[#EEEBDD] p-3 text-center">
                <span className="text-xl">📍</span>
                <p className="mt-2 text-[9px] font-bold">Track Load</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CENTRE: App introduction and buttons */}
      <div className="text-center lg:text-left">
        <p className="font-black uppercase tracking-widest text-[#B5FF00]">
          LOADZY MOBILE APP
        </p>
        <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
          Get the Loadzy <span className="text-[#B5FF00]">App</span>
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[#EEEBDD] sm:text-base">
          Book trucks, find loads, track shipments and manage your transport
          requirements on the go.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
          
<Link
  href="https://play.google.com/store/apps/details?id=com.loadzy.app"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl bg-[#B5FF00] px-5 py-3 font-black text-[#081020] transition hover:bg-white"
>
  Customer App →
</Link>
<Link
  href="https://play.google.com/store/apps/details?id=com.loadzy.app"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl border border-white/40 px-5 py-3 font-black text-white transition hover:bg-white/10"
>
  Driver App →
</Link>
<Link
  href="https://play.google.com/store/apps/details?id=com.loadzy.app"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-xl bg-[#245900] px-5 py-3 font-black text-white transition hover:bg-[#B5FF00] hover:text-[#081020]"
>
  Explore Mobile App →
</Link>

        </div>
      </div>

      {/* RIGHT: App benefits */}
      <div className="border-t border-white/20 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-3xl text-[#B5FF00]">🚚</span>
            <p className="font-bold">Book Trucks Instantly</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-3xl text-[#B5FF00]">📍</span>
            <p className="font-bold">Track Your Shipments</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-3xl text-[#B5FF00]">🔔</span>
            <p className="font-bold">Get Real-time Updates</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>



{/* Transport Guides */}
<section className="relative overflow-hidden bg-[#F5F2E8] px-5 py-20 sm:px-6 lg:py-24">
  <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#B5FF00]/10 blur-3xl" />
  <div className="relative mx-auto max-w-7xl">

    {/* Heading */}
    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#245900]/20 bg-white px-4 py-2">
          <span className="h-2 w-2 rounded-full bg-[#B5FF00]" />
          <span className="text-xs font-black tracking-[0.18em] text-[#245900]">
            LOADZY KNOWLEDGE HUB
          </span>
        </div>

        <h2 className="max-w-2xl text-3xl font-black leading-tight text-[#081020] sm:text-4xl lg:text-5xl">
          Everything You Need to Know About
          <span className="text-[#386800]"> Transport.</span>
        </h2>

        <div className="mt-5 h-1.5 w-24 rounded-full bg-[#B5FF00]" />
      </div>

      <p className="max-w-md text-sm leading-7 text-[#687366] sm:text-base">
        Explore helpful guides on truck types, freight charges, load options
        and smarter transport decisions.
      </p>
    </div>

    {/* Guide Cards */}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[
        {
          href: "/truck-guide",
          number: "01",
          icon: "🚛",
          title: "Truck Information Guide",
          description: "Explore truck types, capacities, dimensions, mileage and body types.",
          tag: "TRUCK KNOWLEDGE",
        },
        {
          href: "/truck-transport-charges-tamil-nadu",
          number: "02",
          icon: "₹",
          title: "Truck Transport Charges in Tamil Nadu",
          description: "Understand how routes, vehicle types and transport requirements affect charges.",
          tag: "TRANSPORT PRICING",
        },
        {
          href: "/how-truck-freight-prices-are-calculated",
          number: "03",
          icon: "📊",
          title: "How Truck Freight Prices Are Calculated",
          description: "Learn about distance, truck selection, load size and route expenses.",
          tag: "FREIGHT GUIDE",
        },
        {
          href: "/full-load-vs-part-load",
          number: "04",
          icon: "📦",
          title: "Full Load vs Part Load Transport",
          description: "Discover the difference between full-load and part-load transportation.",
          tag: "LOAD OPTIONS",
        },
        {
          href: "/how-to-choose-the-right-truck",
          number: "05",
          icon: "🎯",
          title: "How to Choose the Right Truck",
          description: "Find out how to select a suitable truck for your shipment requirements.",
          tag: "SMART SELECTION",
        },
        {
          href: "/house-shifting-truck-guide",
          number: "06",
          icon: "🏠",
          title: "House Shifting Truck Guide",
          description: "Explore truck options for moving household goods and furniture.",
          tag: "HOUSEHOLD MOVING",
        },
      ].map((guide) => (
        <Link
          key={guide.href}
          href={guide.href}
          className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-3xl border-2 border-[#D8D3C4] bg-[#FFFCF5] p-7 shadow-[0_4px_12px_rgba(8,16,32,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-[#245900] hover:shadow-[0_16px_35px_rgba(8,16,32,0.12)]"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3DA] text-3xl transition group-hover:bg-[#B5FF00]">
              {guide.icon}
            </div>
            <span className="text-3xl font-black text-[#D9DECD] transition group-hover:text-[#B5FF00]">
              {guide.number}
            </span>
          </div>

          <p className="mt-6 text-[10px] font-black tracking-[0.16em] text-[#386800]">
            {guide.tag}
          </p>

          <h3 className="mt-2 text-xl font-black leading-snug text-[#081020]">
            {guide.title}
          </h3>

          <p className="mt-3 text-sm leading-6 text-[#687366]">
            {guide.description}
          </p>

          <div className="mt-auto flex items-center justify-between pt-6">
            <span className="text-sm font-black text-[#245900]">
              Explore Guide
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B5FF00] text-lg font-black text-[#081020] transition group-hover:translate-x-1 group-hover:bg-[#245900] group-hover:text-white">
              →
            </span>
          </div>
        </Link>
      ))}
    </div>

    {/* Bottom note */}
    <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#081020] px-7 py-6 text-center sm:flex-row sm:text-left">
      <div>
        <h3 className="text-lg font-black text-white">
          Make smarter transport decisions with LOADZY.
        </h3>
        <p className="mt-1 text-sm text-[#D5DDCA]">
          Explore our guides and find the right transport information.
        </p>
      </div>
      <Link
        href="/truck-guide"
        className="shrink-0 rounded-xl bg-[#B5FF00] px-6 py-3 font-black text-[#081020] transition hover:bg-white"
      >
        Explore Guides →
      </Link>
    </div>

  </div>
</section>



{/* Footer */}
<footer className="relative overflow-hidden bg-[#081020] px-5 pb-6 pt-16 text-white sm:px-6">
  <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#245900]/20 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#B5FF00]/10 blur-3xl" />

  <div className="relative mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">

    {/* Brand */}
    <div className="lg:col-span-1">
      <Link href="/" className="inline-flex items-center">
        <img
          src="/loadzy-icon.png"
          alt="LOADZY - Truck Transport"
          className="h-16 w-auto object-contain"
        />
      </Link>

      <p className="mt-5 max-w-xs text-sm leading-7 text-[#D5D9D0]">
        Load it. Track it. Deliver it.
        Connecting businesses and truck owners with simpler transport solutions across India.
      </p>

      <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#B5FF00]/30 bg-[#B5FF00]/10 px-4 py-2 text-xs font-bold text-[#B5FF00]">
        <span className="h-2 w-2 rounded-full bg-[#B5FF00]" />
        TRANSPORT MADE SIMPLE
      </div>
    </div>

    {/* Quick links */}
    <div>
      <h3 className="text-lg font-black text-[#B5FF00]">Quick Links</h3>
      <div className="mt-6 grid gap-4 text-sm text-[#D5D9D0]">
        <Link href="/services" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Our Services</Link>
        <Link href="/routes" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Transport Routes</Link>
        <Link href="/truck-rates" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Truck Rates</Link>
        <Link href="/truck-owner" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Find Loads</Link>
        <Link href="/track-shipment" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Track Shipment</Link>
        <Link href="/mobile-app" className="transition hover:translate-x-1 hover:text-[#B5FF00]">Mobile App</Link>
      </div>
    </div>

    {/* Explore */}
    <div>
      <h3 className="text-lg font-black text-[#B5FF00]">Explore LOADZY</h3>
      <div className="mt-6 grid gap-4 text-sm text-[#D5D9D0]">
        <Link href="/truck-guide" className="transition hover:text-[#B5FF00]">Truck Information Guide</Link>
        <Link href="/full-load-vs-part-load" className="transition hover:text-[#B5FF00]">Full Load vs Part Load</Link>
        <Link href="/how-to-choose-the-right-truck" className="transition hover:text-[#B5FF00]">Choose the Right Truck</Link>
        <Link href="/house-shifting-truck-guide" className="transition hover:text-[#B5FF00]">House Shifting Guide</Link>
        <Link href="/faq" className="transition hover:text-[#B5FF00]">FAQs</Link>
      </div>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-lg font-black text-[#B5FF00]">Contact LOADZY</h3>

      <a
        href="tel:+919019499448"
        className="mt-6 flex items-center gap-3 text-base font-bold transition hover:text-[#B5FF00]"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B5FF00]/10 text-[#B5FF00]">☎</span>
        +91 90194 99448
      </a>

      <div className="mt-4 flex items-center gap-3 text-sm text-[#D5D9D0]">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B5FF00]/10 text-[#B5FF00]">📍</span>
        Tamil Nadu, India
      </div>

      <Link
        href="/contact"

className="mt-4 inline-flex items-center justify-center whitespace-nowrap rounded-xl bg-[#b5ff00] px-6 py-3 text-lg font-black text-[#081020] shadow-md transition hover:bg-white"
>
        Get in Touch →
      </Link>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="relative mx-auto mt-14 max-w-7xl border-t border-white/10 pt-6">
    <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-[#AAB3A4] sm:flex-row sm:text-left">
      <p>© {new Date().getFullYear()} LOADZY. All rights reserved.</p>

      <div className="flex flex-wrap justify-center gap-6">
        <Link href="/privacy" className="transition hover:text-[#B5FF00]">Privacy Policy</Link>
        <Link href="/terms" className="transition hover:text-[#B5FF00]">Terms & Conditions</Link>
        <Link href="/contact" className="transition hover:text-[#B5FF00]">Contact</Link>
      </div>
    </div>
  </div>
      </footer>
    </main>
  );
}
