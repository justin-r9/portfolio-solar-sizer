export interface VendorReview {
  id: string;
  author: string;
  rating: number;
  text: string;
}

export interface Vendor {
  id: string;
  name: string;
  locationState: string;
  rating: number;
  salesCount: number;
  
  // Pricing
  baseInstallFee: number;
  baseTransportFee: number;
  transportMultiplierPerKm: number;
  
  pricePerKvaInverter: number;
  pricePerBattery: number; // 200Ah 12V
  pricePerPanel: number; // 450W
  
  reviews: VendorReview[];
}

export const STATES = ["Lagos", "Abuja", "Rivers", "Oyo", "Kano", "Enugu"];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: "v1",
    name: "SunPower Dynamics NG",
    locationState: "Lagos",
    rating: 4.8,
    salesCount: 342,
    baseInstallFee: 150000,
    baseTransportFee: 20000,
    transportMultiplierPerKm: 500,
    pricePerKvaInverter: 180000,
    pricePerBattery: 250000,
    pricePerPanel: 85000,
    reviews: [
      { id: "r1-1", author: "Chinedu O.", rating: 5, text: "Excellent service! They installed my 5kVA system flawlessly. Highly recommended." },
      { id: "r1-2", author: "Amina F.", rating: 4.5, text: "Great pricing, but they arrived an hour late. The setup itself is solid though." },
      { id: "r1-3", author: "Wale B.", rating: 5, text: "Very professional from start to finish. The cables were routed neatly." },
      { id: "r1-4", author: "Zainab", rating: 4.8, text: "The team really knows what they are doing. Explained how the inverter works patiently." },
      { id: "r1-5", author: "Ikenna", rating: 5, text: "Zero complaints. Best solar company in Lagos hands down." },
      { id: "r1-6", author: "Yemi T.", rating: 4.5, text: "Good experience overall. System has been running for 3 months with no issues." },
      { id: "r1-7", author: "Samuel", rating: 5, text: "Top quality panels and batteries. You can tell they don't use fake components." },
      { id: "r1-8", author: "Favour", rating: 4.5, text: "Very responsive customer service on WhatsApp before I even bought it." },
      { id: "r1-9", author: "Gbenga", rating: 4.8, text: "Fast installation. They finished a 10kVA setup in under 6 hours." },
      { id: "r1-10", author: "Eze", rating: 5, text: "Will definitely recommend to my neighbors. Worth every Naira." }
    ]
  },
  {
    id: "v2",
    name: "TechGrid Solar",
    locationState: "Abuja",
    rating: 4.1,
    salesCount: 89,
    baseInstallFee: 100000,
    baseTransportFee: 30000,
    transportMultiplierPerKm: 700,
    pricePerKvaInverter: 165000,
    pricePerBattery: 240000,
    pricePerPanel: 80000,
    reviews: [
      { id: "r2-1", author: "Bolaji", rating: 4, text: "The system works well, but the inverter fan is a bit loud. Good value for money though." },
      { id: "r2-2", author: "Sarah T.", rating: 4.2, text: "Installers were a bit messy with the wiring, had to call them back to fix it. Works fine now." },
      { id: "r2-3", author: "Musa", rating: 4.5, text: "Good guys. They gave me a discount on transport." },
      { id: "r2-4", author: "David", rating: 3.8, text: "It's working, but they didn't bring enough solar cables initially so it delayed the job." },
      { id: "r2-5", author: "Joy", rating: 4.5, text: "Pricing is very competitive compared to others in Abuja." },
      { id: "r2-6", author: "Kelechi", rating: 4, text: "Decent setup. The battery rack looks a bit flimsy but it holds." },
      { id: "r2-7", author: "Anita", rating: 3.5, text: "Had an issue with my breaker tripping, they came to fix it after 3 days." },
      { id: "r2-8", author: "Hassan", rating: 4.2, text: "Fairly good service. Installers were polite." },
      { id: "r2-9", author: "Binta", rating: 4, text: "Does the job. Can power my fridge and AC as promised." },
      { id: "r2-10", author: "Victor", rating: 4.5, text: "Solid 4 stars. Would use them again for my office." }
    ]
  },
  {
    id: "v3",
    name: "Lumina Energy",
    locationState: "Lagos",
    rating: 3.5,
    salesCount: 45,
    baseInstallFee: 120000,
    baseTransportFee: 15000,
    transportMultiplierPerKm: 600,
    pricePerKvaInverter: 190000,
    pricePerBattery: 260000,
    pricePerPanel: 82000,
    reviews: [
      { id: "r3-1", author: "Uche", rating: 3, text: "Batteries didn't last as long as expected. They replaced one under warranty, but the process took weeks." },
      { id: "r3-2", author: "Grace", rating: 4, text: "Okay service. Nothing special, but they got the job done." },
      { id: "r3-3", author: "Tunde", rating: 3.5, text: "A bit overpriced for the quality of the installation." },
      { id: "r3-4", author: "Faith", rating: 2.5, text: "They scratched my wall while carrying the batteries up. Not happy." },
      { id: "r3-5", author: "Michael", rating: 4, text: "System is fine, but communication was lacking during the purchase phase." },
      { id: "r3-6", author: "Sandra", rating: 3, text: "Average experience. The panels seem to be underperforming slightly." },
      { id: "r3-7", author: "Emeka", rating: 4, text: "Install was quick, but they left all their trash in my compound." },
      { id: "r3-8", author: "Ngozi", rating: 3.5, text: "It's working okay, but I wish they explained the maintenance better." },
      { id: "r3-9", author: "Ade", rating: 3, text: "Inverter sometimes trips when the pump comes on, even though it was sized for it." },
      { id: "r3-10", author: "Blessing", rating: 4, text: "Good enough if you are on a tight budget." }
    ]
  },
  {
    id: "v4",
    name: "EcoVolt Systems",
    locationState: "Enugu",
    rating: 4.9,
    salesCount: 512,
    baseInstallFee: 200000,
    baseTransportFee: 25000,
    transportMultiplierPerKm: 400,
    pricePerKvaInverter: 175000,
    pricePerBattery: 245000,
    pricePerPanel: 88000,
    reviews: [
      { id: "r4-1", author: "Tunde", rating: 5, text: "The absolute best! Very professional, clean installation, and the components are top tier." },
      { id: "r4-2", author: "Nneka", rating: 4.8, text: "Fantastic. Worth the premium installation fee for the peace of mind." },
      { id: "r4-3", author: "Obinna", rating: 5, text: "I've used 3 different solar companies before. EcoVolt is miles ahead of them all." },
      { id: "r4-4", author: "Chioma", rating: 5, text: "Perfect execution. They even synced my inverter to my Wi-Fi so I can monitor it on my phone." },
      { id: "r4-5", author: "Kalu", rating: 4.8, text: "Extremely reliable. System switches over instantly, I don't even notice when NEPA takes light." },
      { id: "r4-6", author: "Amaka", rating: 5, text: "Customer service is 10/10. They called me a week later just to check if everything was fine." },
      { id: "r4-7", author: "Chuka", rating: 4.8, text: "Very neat battery rack setup. Looks like an art piece in my garage." },
      { id: "r4-8", author: "Uju", rating: 5, text: "Highly recommend. If you want peace of mind, just use EcoVolt." },
      { id: "r4-9", author: "Ebuka", rating: 4.8, text: "Slightly expensive installation but the quality justifies it." },
      { id: "r4-10", author: "Ada", rating: 5, text: "Flawless service. No complaints whatsoever." }
    ]
  },
  {
    id: "v5",
    name: "Naija Solar Hub",
    locationState: "Rivers",
    rating: 2.8,
    salesCount: 12,
    baseInstallFee: 80000,
    baseTransportFee: 10000,
    transportMultiplierPerKm: 800,
    pricePerKvaInverter: 150000,
    pricePerBattery: 220000,
    pricePerPanel: 75000,
    reviews: [
      { id: "r5-1", author: "Femi", rating: 2, text: "Cheap prices, but terrible customer support. System failed after 2 months and they stopped picking my calls." },
      { id: "r5-2", author: "David", rating: 3.5, text: "You get what you pay for. It works, but don't expect premium support." },
      { id: "r5-3", author: "Chijioke", rating: 2, text: "Sold me a used battery disguised as new. Avoid at all costs." },
      { id: "r5-4", author: "Mary", rating: 3, text: "It took them 3 days to install a simple 3kVA system. Very disorganized." },
      { id: "r5-5", author: "Kingsley", rating: 1.5, text: "My inverter blew up after a week. Still fighting them for a refund." },
      { id: "r5-6", author: "Precious", rating: 3.5, text: "The installation was cheap, but I had to hire another electrician to fix their wiring." },
      { id: "r5-7", author: "Tari", rating: 2.5, text: "Panels are definitely not 450W as advertised. Poor generation." },
      { id: "r5-8", author: "Ibrahim", rating: 3, text: "Very rough work. They don't know how to balance the load properly." },
      { id: "r5-9", author: "Ejiro", rating: 2, text: "Regret using them. The cheap price isn't worth the headache." },
      { id: "r5-10", author: "Nnamdi", rating: 4, text: "I must be the lucky one. My system has been working fine for 6 months." }
    ]
  }
];
