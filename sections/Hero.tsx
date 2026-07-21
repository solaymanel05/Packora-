import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid items-center gap-12 md:grid-cols-2">
        
        {/* Left */}
        <div>
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Trusted Packaging Supplier
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight">
            High-Quality Packaging Solutions
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            Discover premium packaging products including boxes,
            tapes, bubble wrap, and shipping supplies for businesses
            and individuals.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/products"
              className="rounded-lg bg-green-700 px-6 py-3 text-white hover:bg-green-800"
            >
              Shop Now
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-green-700 px-6 py-3 text-green-700 hover:bg-green-50"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right */}
        <div className="relative h-[500px]">
          <Image
            src="/images/hero.jpg"
            alt="Packaging"
            fill
            className="rounded-2xl object-cover"
            priority
          />
        </div>

      </div>
    </section>
  );
}