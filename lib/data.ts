// ============================================================
// A to Z Travels — Central Data/Content Layer
// Replace placeholder text, images, and contact info here
// ============================================================

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const CONTACT_INFO = {
  businessName: "A to Z Travels",
  phone: "+91 73048 46317",
  whatsapp: "+91 73048 46317",
  whatsappLink: "https://wa.me/917304846317",
  email: "atoztravels7070@gmail.com",
  address: "India",
  workingHours: {
    weekdays: "Mon – Sat: 9:00 AM – 8:00 PM",
    sunday: "Sun: 10:00 AM – 5:00 PM",
  },
};

export const SERVICES = [
  {
    id: "flight-booking",
    icon: "✈️",
    title: "Flight Booking",
    description:
      "Domestic and international flight bookings at the best prices. We compare hundreds of airlines to get you the most affordable fares.",
    image: "/placeholders/service-flight.jpg",
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "train-booking",
    icon: "🚆",
    title: "Train Ticket Booking",
    description:
      "Hassle-free train ticket reservations across India. Tatkal, general, and premium class bookings handled quickly.",
    image: "/placeholders/service-train.jpg",
    color: "from-green-500 to-green-700",
  },
  {
    id: "bus-booking",
    icon: "🚌",
    title: "Bus Ticket Booking",
    description:
      "Comfortable and affordable bus bookings across all major routes. AC, sleeper, and Volvo options available.",
    image: "/placeholders/service-bus.jpg",
    color: "from-orange-500 to-orange-700",
  },
  {
    id: "hotel-booking",
    icon: "🏨",
    title: "Hotel Booking",
    description:
      "Find and book the perfect hotel for your stay. From budget guesthouses to luxury 5-star resorts worldwide.",
    image: "/placeholders/service-hotel.jpg",
    color: "from-purple-500 to-purple-700",
  },
];

export const FEATURES = [
  {
    icon: "💰",
    title: "Affordable Prices",
    description:
      "We negotiate the best deals so you always get the most value for your money.",
  },
  {
    icon: "🤝",
    title: "Trusted Travel Partner",
    description:
      "Years of experience helping thousands of satisfied travelers across India and abroad.",
  },
  {
    icon: "⚡",
    title: "Instant Booking Support",
    description:
      "Get your bookings confirmed quickly. Our team responds within minutes.",
  },
  {
    icon: "🎯",
    title: "Personalized Assistance",
    description:
      "Every trip is unique. We tailor our services to match your specific travel needs.",
  },
  {
    icon: "🔒",
    title: "Secure Booking Process",
    description:
      "Your payments and personal data are 100% safe with our secure, encrypted systems.",
  },
  {
    icon: "💬",
    title: "Fast Response",
    description:
      "Available on WhatsApp and phone for quick queries, changes, and support.",
  },
  {
    icon: "👨‍💼",
    title: "Experienced Team",
    description:
      "Our travel experts have years of hands-on experience in the travel industry.",
  },
];

export const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Select a Service",
    description:
      "Browse our range of travel services and choose what you need — flights, hotels, visa, and more.",
    icon: "🔍",
  },
  {
    step: 2,
    title: "Contact Our Team",
    description:
      "Reach us via WhatsApp, phone, or our contact form. Share your travel requirements.",
    icon: "📞",
  },
  {
    step: 3,
    title: "Confirm Your Booking",
    description:
      "We'll share the best available options and pricing. Choose your preferred option and confirm.",
    icon: "✅",
  },
  {
    step: 4,
    title: "Receive Your Tickets",
    description:
      "Get your confirmed tickets and travel documents delivered instantly to your email or WhatsApp.",
    icon: "🎉",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Mumbai, India",
    rating: 5,
    review:
      "Excellent service! Booked my Dubai trip package through A to Z Travels and everything was perfectly arranged. Highly recommend to everyone.",
    avatar: "/placeholders/avatar-1.jpg",
    service: "Holiday Package",
  },
  {
    id: 2,
    name: "Priya Patel",
    location: "Ahmedabad, India",
    rating: 5,
    review:
      "Got my visa done in just 3 days! The team was extremely helpful and guided me through every step of the process. Very professional.",
    avatar: "/placeholders/avatar-2.jpg",
    service: "Visa Assistance",
  },
  {
    id: 3,
    name: "Mohammed Iqbal",
    location: "Hyderabad, India",
    rating: 5,
    review:
      "Booked Umrah package for our whole family. The arrangements were top notch and the prices were very reasonable. JazakAllah Khair!",
    avatar: "/placeholders/avatar-3.jpg",
    service: "Umrah Package",
  },
  {
    id: 4,
    name: "Sunita Verma",
    location: "Delhi, India",
    rating: 5,
    review:
      "Needed Tatkal train tickets urgently and the team arranged them within an hour! Fast, reliable, and very affordable. Will use again.",
    avatar: "/placeholders/avatar-4.jpg",
    service: "Train Booking",
  },
  {
    id: 5,
    name: "Arjun Nair",
    location: "Kerala, India",
    rating: 5,
    review:
      "Best travel agency I've used. Got great flight deals for my Singapore trip. Customer support was available even late at night.",
    avatar: "/placeholders/avatar-5.jpg",
    service: "Flight Booking",
  },
  {
    id: 6,
    name: "Fatima Khan",
    location: "Pune, India",
    rating: 5,
    review:
      "Passport renewal assistance was seamless. They took care of all the paperwork and I got my passport on time. Thank you so much!",
    avatar: "/placeholders/avatar-6.jpg",
    service: "Passport Assistance",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How do I book a service with A to Z Travels?",
    answer:
      "Simply contact us via WhatsApp at +91 73048 46317 or fill out our contact form. Share your travel details and our team will get back to you within minutes with the best options.",
  },
  {
    question: "Do you offer the best price guarantee?",
    answer:
      "We strive to offer the most competitive prices. We compare multiple options across airlines, hotels, and providers to ensure you get the best deal available.",
  },
  {
    question: "How quickly can you confirm a booking?",
    answer:
      "Most bookings are confirmed within a few hours. For urgent Tatkal or last-minute bookings, we can often confirm within 30–60 minutes.",
  },
  {
    question: "Is it safe to pay through A to Z Travels?",
    answer:
      "Absolutely. We use secure payment methods and your personal information is kept strictly confidential. We follow all standard security protocols.",
  },
  {
    question: "Do you offer group travel bookings?",
    answer:
      "Yes, we specialize in group bookings for families and corporate teams. Group bookings often come with special discounts.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer:
      "Cancellation and modification policies depend on the specific airline, hotel, or service provider. We'll always inform you of the terms before you confirm a booking.",
  },
  {
    question: "What are your working hours?",
    answer:
      "We're available Monday to Saturday from 9 AM to 8 PM, and Sunday from 10 AM to 5 PM. For urgent matters, you can always reach us on WhatsApp.",
  },
  {
    question: "Do you book both domestic and international flights?",
    answer:
      "Yes! We book both domestic and international flights at competitive prices. Share your travel dates and destination and we'll find you the best options.",
  },
];

export const STATS = [
  { value: "5000+", label: "Happy Travelers" },
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Destinations" },
  { value: "24/7", label: "Support" },
];
