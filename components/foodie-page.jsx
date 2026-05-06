import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Bike,
  CalendarDays,
  Camera,
  Check,
  ChevronUp,
  Clock3,
  Coffee,
  Drumstick,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pin,
  Pizza,
  Sandwich,
  Search,
  Send,
  Star,
  UserRound,
  X,
  Beef,
} from "lucide-react";

import {
  banners,
  blogPosts,
  foodMenuItems,
  menuFilters,
  navLinks,
  promoItems,
  testimonials,
  aboutPoints,
} from "@/components/foodie-data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const containerClass = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const actionButtonClass =
  "h-11 cursor-pointer rounded-full bg-[var(--brand-orange)] px-7 text-sm font-semibold text-white shadow-[0_14px_30px_-22px_var(--brand-orange)] transition-colors hover:bg-[var(--brand-orange-dark)]";

const promoIconMap = {
  pizza: Pizza,
  drink: Coffee,
  fries: Sandwich,
  burger: Beef,
  chicken: Drumstick,
};

function SectionHeader({ subtitle, title, accent, text, className = "" }) {
  return (
    <div className={cn("mx-auto max-w-2xl text-center", className)}>
      {subtitle ? (
        <p className="font-script text-3xl text-[var(--brand-orange)]">{subtitle}</p>
      ) : null}
      <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
        {title}{" "}
        {accent ? <span className="text-[var(--brand-red)]">{accent}</span> : null}
      </h2>
      {text ? <p className="mt-4 text-sm leading-7 text-[var(--muted-copy)] sm:text-base">{text}</p> : null}
    </div>
  );
}

function SearchOverlay({ open, onClose, query, onQueryChange, results }) {
  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] bg-black/75 px-4 pt-20 transition duration-300 sm:pt-28",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
      aria-hidden={!open}
    >
      <div className="mx-auto max-w-2xl">
        <div className="rounded-3xl bg-white/95 p-5 shadow-2xl ring-1 ring-black/5 backdrop-blur">
          <div className="flex items-center gap-3">
            <Search className="size-5 text-[var(--brand-orange)]" />
            <Input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Type keywords here..."
              aria-label="Search here"
              className="h-12 rounded-full border-[var(--brand-orange)]/30 bg-white px-4 text-base focus-visible:ring-[var(--brand-orange)]/40"
            />
            <Button
              type="button"
              onClick={onClose}
              size="icon"
              variant="ghost"
              className="size-12 cursor-pointer rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              aria-label="Cancel search"
            >
              <X className="size-5" />
            </Button>
          </div>

          {query ? (
            <div className="mt-4 rounded-2xl bg-[var(--warm-surface)] p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-copy)]">
                Quick Matches
              </p>
              {results.length > 0 ? (
                <ul className="space-y-2">
                  {results.slice(0, 5).map((result) => (
                    <li key={`${result.type}-${result.title}`}>
                      <a
                        href={result.href}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-sm font-medium text-[var(--ink)] transition hover:bg-zinc-50"
                      >
                        <span>{result.title}</span>
                        <ArrowRight className="size-4 text-[var(--brand-orange)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[var(--muted-copy)]">No results yet. Try menu names like pizza or burger.</p>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function FoodMenu({ activeFilter, onFilterChange }) {
  const visibleItems =
    activeFilter === "All"
      ? foodMenuItems
      : foodMenuItems.filter((item) => item.filter === activeFilter);

  return (
    <section id="food-menu" className="section-shell bg-white py-20">
      <div className={containerClass}>
        <SectionHeader
          subtitle="Popular Dishes"
          title="Our Delicious"
          accent="Foods"
          text="Food is any substance consumed to provide nutritional support for an organism."
        />

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {menuFilters.map((filter) => (
            <Button
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              className={cn(
                "h-10 cursor-pointer rounded-full border px-5 text-xs font-semibold tracking-[0.11em] uppercase transition",
                activeFilter === filter
                  ? "border-transparent bg-[var(--brand-orange)] text-white hover:bg-[var(--brand-orange-dark)]"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-[var(--brand-orange)] hover:text-[var(--brand-orange)]",
              )}
            >
              {filter}
            </Button>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <Card
              key={item.title}
              className="overflow-hidden rounded-3xl border border-zinc-200/70 bg-white p-0 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-3xl bg-[var(--warm-surface)]">
                  <span className="absolute left-3 top-3 z-10 rounded-full bg-[var(--brand-red)] px-3 py-1 text-xs font-semibold text-white">
                    {item.discount}
                  </span>
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={300}
                    height={300}
                    className="h-52 w-full object-contain p-5 transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-3 flex justify-center">
                    <Button className={cn(actionButtonClass, "h-9 px-5 text-xs")}>
                      Order Now
                    </Button>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[var(--brand-orange)]">{item.category}</p>
                    <div className="flex items-center gap-1 text-[var(--brand-orange)]">
                      {[...Array(5)].map((_, index) => (
                        <Star key={index} className="size-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-[var(--ink)]">{item.title}</h3>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="text-[var(--muted-copy)]">Price:</span>
                    <span className="font-semibold text-[var(--brand-red)]">{item.price}</span>
                    <span className="text-zinc-400 line-through">{item.oldPrice}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FoodiePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [deliveryShift, setDeliveryShift] = useState(-80);
  const [query, setQuery] = useState("");
  const [bookForm, setBookForm] = useState({
    fullName: "",
    email: "",
    totalPerson: "person",
    date: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  const deliveryRef = useRef(null);
  const lastScrollRef = useRef(0);

  const searchResults = useMemo(() => {
    const pool = [
      ...foodMenuItems.map((item) => ({ title: item.title, type: "food", href: "#food-menu" })),
      ...blogPosts.map((post) => ({ title: post.title, type: "blog", href: "#blog" })),
      ...promoItems.map((promo) => ({ title: promo.title, type: "promo", href: "#home" })),
    ];

    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return [];
    }

    return pool.filter((item) => item.title.toLowerCase().includes(normalized));
  }, [query]);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const active = scrollY >= 100;
      setIsSticky(active);
      setShowBackToTop(active);

      const deliveryNode = deliveryRef.current;
      if (deliveryNode) {
        const top = deliveryNode.getBoundingClientRect().top;
        if (top < 500 && top > -250) {
          setDeliveryShift((current) => {
            const delta = scrollY > lastScrollRef.current ? 1 : -1;
            return Math.min(120, Math.max(-120, current + delta));
          });
        }
      }

      lastScrollRef.current = scrollY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen || isSearchOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    return () => document.body.classList.remove("overflow-hidden");
  }, [isMenuOpen, isSearchOpen]);

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleBookSubmit = (event) => {
    event.preventDefault();
    setFormStatus("Table booked successfully. We'll contact you shortly.");
    setBookForm({
      fullName: "",
      email: "",
      totalPerson: "person",
      date: "",
      message: "",
    });
  };

  return (
    <div id="top" className="relative overflow-x-clip bg-white text-[var(--muted-copy)]">
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          isSticky ? "bg-white/95 shadow-xl backdrop-blur-lg" : "bg-transparent",
        )}
      >
        <div className={containerClass}>
          <div className="flex h-20 items-center justify-between">
            <a href="#home" className="font-heading text-4xl font-semibold text-[var(--ink)]">
              Foodie<span className="text-[var(--brand-red)]">.</span>
            </a>

            <nav className="hidden md:block">
              <ul className="flex items-center gap-7">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className="text-sm font-medium text-zinc-700 transition hover:text-[var(--brand-orange)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                type="button"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="size-10 cursor-pointer rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                aria-label="Search"
              >
                <Search className="size-4" />
              </Button>

              <Button className={cn(actionButtonClass, "hidden sm:inline-flex")}>Reservation</Button>

              <Button
                type="button"
                size="icon"
                onClick={() => setIsMenuOpen((current) => !current)}
                className="size-10 cursor-pointer rounded-full border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 md:hidden"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "origin-top overflow-hidden transition-all duration-300 md:hidden",
              isMenuOpen ? "max-h-80 pb-4 opacity-100" : "max-h-0 opacity-0",
            )}
          >
            <nav className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
              <ul className="space-y-1.5">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 hover:text-[var(--brand-orange)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <SearchOverlay
        open={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        query={query}
        onQueryChange={setQuery}
        results={searchResults}
      />

      <main>
        <section
          id="home"
          className="relative overflow-hidden bg-cover bg-center pb-20 pt-28 sm:pt-32"
          style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-white/75" />
          <div className={cn(containerClass, "relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]")}>
            <div>
              <p className="font-script text-4xl text-[var(--brand-orange)]">Eat Sleep And</p>
              <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
                Supper delicious Burger in town!
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted-copy)] sm:text-base">
                Food is any substance consumed to provide nutritional support for an organism.
              </p>
              <div className="mt-7">
                <Button className={actionButtonClass}>Book A Table</Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/assets/images/hero-banner-bg.png"
                alt=""
                width={820}
                height={716}
                className="w-full object-contain opacity-90"
                priority
              />
              <Image
                src="/assets/images/hero-banner.png"
                alt="Burger"
                width={700}
                height={637}
                className="absolute inset-x-0 bottom-0 mx-auto w-[84%] object-contain"
                priority
              />
            </div>
          </div>
        </section>

        <section className="section-shell section-divider-top bg-white py-20">
          <div className={containerClass}>
            <ul className="flex snap-x gap-4 overflow-x-auto pb-3">
              {promoItems.map((item) => {
                const Icon = promoIconMap[item.icon];
                return (
                  <li key={item.title} className="min-w-[275px] flex-1 snap-start sm:min-w-[290px]">
                    <Card className="h-full rounded-3xl border border-zinc-200 bg-white p-0 transition hover:-translate-y-1 hover:shadow-xl">
                      <CardContent className="p-6">
                        <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-[var(--warm-surface)] text-[var(--brand-orange)]">
                          <Icon className="size-7" />
                        </span>
                        <h3 className="mt-4 font-heading text-2xl font-semibold text-[var(--ink)]">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[var(--muted-copy)]">{item.description}</p>
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={300}
                          height={300}
                          className="mx-auto mt-3 h-44 w-44 object-contain"
                        />
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="about" className="section-shell section-divider-bottom bg-[var(--warm-surface)] py-20">
          <div className={cn(containerClass, "grid items-center gap-12 lg:grid-cols-2")}>
            <div className="relative">
              <Image
                src="/assets/images/about-banner.png"
                alt="Burger with Drinks"
                width={509}
                height={459}
                className="w-full max-w-xl object-contain"
              />
              <Image
                src="/assets/images/sale-shape-red.png"
                alt="Get up to 50% off now"
                width={216}
                height={226}
                className="spin-soft absolute -right-3 -top-5 w-28 sm:w-36"
              />
            </div>

            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                Caferio, Burgers, and Best Pizzas{" "}
                <span className="text-[var(--brand-red)]">in Town!</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted-copy)] sm:text-base">
                The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng
                during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by
                families.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {aboutPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2">
                    <Check className="size-4 text-[var(--brand-orange)]" />
                    <span className="text-sm font-medium text-zinc-800">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button className={actionButtonClass}>Order Now</Button>
              </div>
            </div>
          </div>
        </section>

        <FoodMenu activeFilter={activeFilter} onFilterChange={setActiveFilter} />

        <section
          className="section-shell section-divider-top bg-cover bg-center py-20"
          style={{ backgroundImage: "url('/assets/images/hero-bg.jpg')" }}
        >
          <div className="absolute inset-0" />
          <div className={cn(containerClass, "relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]")}>
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                The Foodie Have Excellent Of{" "}
                <span className="text-[var(--brand-red)]">Quality Burgers!</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted-copy)] sm:text-base">
                The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng
                during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by
                families.
              </p>
              <div className="mt-7">
                <Button className={actionButtonClass}>Order Now</Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/assets/images/cta-banner.png"
                alt="Burger"
                width={700}
                height={637}
                className="mx-auto w-full max-w-2xl object-contain"
              />
              <Image
                src="/assets/images/sale-shape.png"
                alt="Get up to 50% off now"
                width={216}
                height={226}
                className="spin-soft absolute left-0 top-0 w-28 sm:w-36"
              />
            </div>
          </div>
        </section>

        <section className="section-shell section-divider-bottom bg-[var(--warm-surface)] py-20">
          <div className={cn(containerClass, "grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]")}>
            <div>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
                A Moments Of Delivered On <span className="text-[var(--brand-red)]">Right Time</span> & Place
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted-copy)] sm:text-base">
                The restaurants in Hangzhou also catered to many northern Chinese who had fled south from Kaifeng
                during the Jurchen invasion of the 1120s, while it is also known that many restaurants were run by
                families.
              </p>
              <div className="mt-7">
                <Button className={actionButtonClass}>Order Now</Button>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/assets/images/delivery-banner-bg.png"
                alt="Clouds"
                width={700}
                height={602}
                className="w-full object-contain"
              />
              <div
                ref={deliveryRef}
                className="absolute -bottom-3 left-0 w-full transition-transform duration-100"
                style={{ transform: `translateX(${deliveryShift}px)` }}
              >
                <Image
                  src="/assets/images/delivery-boy.svg"
                  alt="Delivery boy"
                  width={1000}
                  height={880}
                  className="w-full object-contain"
                />
              </div>
              <span className="absolute left-2 top-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow">
                <Bike className="size-4 text-[var(--brand-orange)]" />
                Fast Delivery
              </span>
            </div>
          </div>
        </section>

        <section className="section-shell section-divider-top bg-white py-20">
          <div className={containerClass}>
            <SectionHeader
              subtitle="Testimonials"
              title="Our Customers"
              accent="Reviews"
              text="Food is any substance consumed to provide nutritional support for an organism."
            />

            <ul className="mt-10 flex snap-x gap-5 overflow-x-auto pb-3">
              {testimonials.map((person) => (
                <li key={person.name} className="min-w-[300px] flex-1 snap-start sm:min-w-[340px]">
                  <Card className="h-full rounded-3xl border border-zinc-200 bg-white p-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <Image
                          src={person.image}
                          alt={person.name}
                          width={80}
                          height={80}
                          className="size-16 rounded-full object-cover ring-2 ring-[var(--brand-orange)]/20"
                        />
                        <div>
                          <h3 className="font-heading text-xl font-semibold text-[var(--ink)]">{person.name}</h3>
                          <p className="text-sm text-[var(--muted-copy)]">{person.title}</p>
                        </div>
                      </div>
                      <blockquote className="mt-4 text-sm leading-7 text-[var(--muted-copy)]">{person.text}</blockquote>
                      <div className="mt-4 flex items-center gap-1 text-[var(--brand-orange)]">
                        {[...Array(5)].map((_, index) => (
                          <Star key={index} className="size-4 fill-current" />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-shell section-divider-bottom bg-[var(--warm-surface)] py-20">
          <div className={containerClass}>
            <div className="grid gap-4 md:grid-cols-2">
              {banners.map((banner) => (
                <article
                  key={banner.title}
                  className={cn(
                    "group relative overflow-hidden rounded-3xl bg-zinc-800",
                    banner.size === "lg" ? "md:col-span-2 md:h-[370px] lg:col-span-1 lg:h-[460px]" : "",
                    banner.size === "sm" ? "h-[240px]" : "",
                    banner.size === "md" ? "md:col-span-2 h-[240px]" : "",
                  )}
                >
                  <Image
                    src={banner.image}
                    alt={banner.title}
                    width={550}
                    height={465}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-6">
                    <div>
                      {banner.subtitle ? (
                        <p className="font-script text-3xl text-[var(--brand-orange)]">{banner.subtitle}</p>
                      ) : null}
                      <h3 className="mt-1 max-w-sm font-heading text-2xl font-semibold text-white">{banner.title}</h3>
                      <p className="mt-1 text-sm text-white/90">{banner.text}</p>
                      <Button className={cn(actionButtonClass, "mt-4 h-9 px-5 text-xs")}>Order Now</Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="blog" className="section-shell section-divider-top bg-white py-20">
          <div className={containerClass}>
            <SectionHeader
              subtitle="Latest Blog Posts"
              title="This Is All About"
              accent="Foods"
              text="Food is any substance consumed to provide nutritional support for an organism."
            />

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Card key={post.title} className="overflow-hidden rounded-3xl border border-zinc-200 p-0 shadow-sm">
                  <CardContent className="p-0">
                    <div className="relative">
                      <Image
                        src={post.image}
                        alt={post.title}
                        width={600}
                        height={390}
                        className="h-56 w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--brand-red)] px-3 py-1 text-xs font-semibold text-white">
                        {post.badge}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--muted-copy)]">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="size-3.5 text-[var(--brand-orange)]" /> Jan 01 2022
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <UserRound className="size-3.5 text-[var(--brand-orange)]" /> Jonathan Smith
                        </span>
                      </div>

                      <h3 className="mt-3 font-heading text-xl font-semibold text-[var(--ink)]">{post.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[var(--muted-copy)]">
                        Financial experts support or help you to to find out which way you can raise your funds
                        more...
                      </p>
                      <a
                        href="#"
                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand-orange)] transition hover:text-[var(--brand-orange-dark)]"
                      >
                        Read More
                        <ArrowRight className="size-4" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="overflow-hidden bg-[var(--ink)] text-white">
        <div
          className="bg-cover bg-center bg-no-repeat py-20"
          style={{ backgroundImage: "url('/assets/images/footer-illustration.png')" }}
        >
          <div className={cn(containerClass, "grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1.3fr]")}>
            <div>
              <a href="#home" className="font-heading text-4xl font-semibold text-white">
                Foodie<span className="text-[var(--brand-red)]">.</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/80">
                Financial experts support or help you to to find out which way you can raise your funds more.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a className="social-badge" href="#" aria-label="Community chat">
                  <MessageCircle className="size-4" />
                </a>
                <a className="social-badge" href="#" aria-label="Share">
                  <Send className="size-4" />
                </a>
                <a className="social-badge" href="#" aria-label="Moments">
                  <Camera className="size-4" />
                </a>
                <a className="social-badge" href="#" aria-label="Pin">
                  <Pin className="size-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-xl font-semibold">Contact Info</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="inline-flex items-center gap-2">
                  <Phone className="size-4 text-[var(--brand-orange)]" />
                  +1 (062) 109-9222
                </li>
                <li className="inline-flex items-center gap-2">
                  <Mail className="size-4 text-[var(--brand-orange)]" />
                  Info@YourGmail24.com
                </li>
                <li className="inline-flex items-start gap-2">
                  <MapPin className="mt-0.5 size-4 text-[var(--brand-orange)]" />
                  153 Williamson Plaza, Maggieberg, MT 09514
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xl font-semibold">Opening Hours</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="inline-flex items-start gap-2">
                  <Clock3 className="mt-0.5 size-4 text-[var(--brand-orange)]" />
                  Monday-Friday: 08:00-22:00
                </li>
                <li>Tuesday 4PM: Till Mid Night</li>
                <li>Saturday: 10:00-16:00</li>
              </ul>
            </div>

            <form onSubmit={handleBookSubmit} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20">
              <h3 className="font-heading text-xl font-semibold text-white">Book a Table</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Input
                  value={bookForm.fullName}
                  onChange={(event) =>
                    setBookForm((current) => ({ ...current, fullName: event.target.value }))
                  }
                  required
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="h-10 border-white/30 bg-white/10 text-white placeholder:text-white/60"
                />
                <Input
                  type="email"
                  value={bookForm.email}
                  onChange={(event) =>
                    setBookForm((current) => ({ ...current, email: event.target.value }))
                  }
                  required
                  placeholder="Email"
                  aria-label="Email"
                  className="h-10 border-white/30 bg-white/10 text-white placeholder:text-white/60"
                />
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Select
                  value={bookForm.totalPerson}
                  onValueChange={(value) =>
                    setBookForm((current) => ({ ...current, totalPerson: value }))
                  }
                >
                  <SelectTrigger className="h-10 w-full border-white/30 bg-white/10 text-white data-placeholder:text-white/60">
                    <SelectValue placeholder="Person" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="person">Person</SelectItem>
                    <SelectItem value="2 person">2 Person</SelectItem>
                    <SelectItem value="3 person">3 Person</SelectItem>
                    <SelectItem value="4 person">4 Person</SelectItem>
                    <SelectItem value="5 person">5 Person</SelectItem>
                  </SelectContent>
                </Select>

                <Input
                  type="date"
                  value={bookForm.date}
                  onChange={(event) =>
                    setBookForm((current) => ({ ...current, date: event.target.value }))
                  }
                  aria-label="Reservation date"
                  className="h-10 border-white/30 bg-white/10 text-white"
                />
              </div>

              <Textarea
                required
                value={bookForm.message}
                onChange={(event) =>
                  setBookForm((current) => ({ ...current, message: event.target.value }))
                }
                placeholder="Message"
                aria-label="Message"
                className="mt-3 min-h-28 border-white/30 bg-white/10 text-white placeholder:text-white/60"
              />

              <Button type="submit" className={cn(actionButtonClass, "mt-4 w-full")}>
                Book a Table
              </Button>

              {formStatus ? (
                <p className="mt-3 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs font-medium text-emerald-100">
                  {formStatus}
                </p>
              ) : null}
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 text-center text-sm text-white/80">
          &copy; 2022 codewithsadee All Rights Reserved.
        </div>
      </footer>

      <a
        href="#top"
        className={cn(
          "fixed bottom-5 right-5 z-50 inline-flex size-11 items-center justify-center rounded-full bg-[var(--brand-orange)] text-white shadow-lg transition-all hover:bg-[var(--brand-orange-dark)]",
          showBackToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-5 opacity-0",
        )}
        aria-label="Back to top"
      >
        <ChevronUp className="size-5" />
      </a>
    </div>
  );
}
