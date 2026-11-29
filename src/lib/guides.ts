import { siteConfig } from "@/config/site";
import { priceTables } from "@/lib/guide";

/** Articles for people searching Google. In the texts, [words](address) is a link. */
export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] };

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  blocks: GuideBlock[];
  faqs: Array<{ question: string; answer: string }>;
};

/** A price from the offices' own list, so an article never shows an old one: the build stops if it is gone. */
function price(office: string, name: string) {
  const table = priceTables.find((item) => item.office.includes(office));
  const cell = table?.rows.find((row) => row.some((value) => value.trim().toLowerCase() === name))?.[table.priceColumn];
  const amount = Number((cell ?? "").replace(/[^\d]/g, ""));
  if (!amount) throw new Error(`guides: no "${name}" price for ${office} in the customer guide`);
  return amount;
}
const ssp = (amount: number) => `${amount.toLocaleString("en-US")} SSP`;

const gorom = { hour: price("Gorom", "1 hour"), week: price("Gorom", "1 week") };
const head = { hour: price("Head Office", "1 hour"), week: price("Head Office", "1 week") };
const goromWeekPerHour = ssp(Math.round(gorom.week / (7 * 24)));

const phone = siteConfig.contact.phone;
const cloud = siteConfig.cloudUrl;

export const guides: Guide[] = [
  {
    slug: "home-office-internet-juba",
    title: "Home and Office Internet in Juba: How to Choose",
    seoTitle: "Home & Office Internet in Juba, South Sudan: How to Choose",
    description:
      "Compare WiFi vouchers, a dedicated connection and Starlink for your home or office in Juba, South Sudan. What each suits, what to ask, and how to get started.",
    blocks: [
      { type: "p", text: "For most people in Juba, the choice is between three things: WiFi vouchers, a dedicated home or office connection, and Starlink. Vouchers suit light or occasional use near a hotspot. A dedicated connection suits people who need internet every day. Starlink suits places where other internet is limited." },
      { type: "h2", text: "Compare the three options" },
      {
        type: "table",
        columns: ["Option", "Best for", "How you pay", "Check first"],
        rows: [
          ["WiFi vouchers", "Students, visitors and occasional users near a Hotzonex office", `Prepaid, from ${ssp(gorom.hour)} at Gorom`, "One device per voucher, only at the office where you bought it"],
          ["Dedicated connection", "Homes, shops and offices that need internet every day", "Individual quote", "Whether it is available at your location"],
          ["Starlink", "Places where other internet is limited", "Individual quote for installation and activation", "Space with a clear view of the sky, and steady power"],
        ],
      },
      { type: "h2", text: "When WiFi vouchers are enough" },
      { type: "p", text: "A voucher is the simplest way to start, because there is no contract and nothing to install. Hotzonex vouchers are unlimited for their period." },
      { type: "p", text: `Longer vouchers cost much less per hour. At our Gorom office, one hour costs ${ssp(gorom.hour)} and one week costs ${ssp(gorom.week)}, about ${goromWeekPerHour} per hour. At Jebel-Iraq Head Office, one hour costs ${ssp(head.hour)} and one week costs ${ssp(head.week)}.` },
      { type: "p", text: "The time runs continuously from activation, even when you are not browsing. Choose the length that matches your visit. [See all voucher prices](/pricing)." },
      { type: "h2", text: "When a home or office needs its own connection" },
      { type: "p", text: "Choose a dedicated connection when several people or devices need internet every day. It also suits work that cannot stop, such as a shop, an office or online classes." },
      { type: "p", text: "Hotzonex plans the installation, advises on the router and cabling, and helps when something goes wrong. The price depends on your place and needs, so we quote each one. [Read about home and office internet](/services/home-office-internet)." },
      { type: "h2", text: "When Starlink makes sense" },
      { type: "p", text: "Starlink uses satellites, so it can work where other internet does not reach. The dish needs an open view of the sky, and it needs electricity all the time it is in use." },
      { type: "p", text: "Hotzonex helps with placement, installation, activation and testing. [Read about Starlink installation in Juba](/services/starlink-installation-activation)." },
      { type: "h2", text: "Seven questions to ask before you pay" },
      {
        type: "ol",
        items: [
          "Is the service available at my exact location?",
          "How many people and devices can use it at the same time?",
          "What is the total cost to start, including equipment and installation?",
          "What do I pay each month, and in which currency?",
          "Is there a data limit, and what happens when I reach it?",
          "What happens when the power goes off?",
          "Who do I call when it stops working, and at what hours?",
        ],
      },
      { type: "h2", text: "How to start" },
      { type: "p", text: `Send us your location, the number of people who will use the internet, and what you use it for. We recommend an option and give you a quote. Call or WhatsApp ${phone}, or [contact us here](/contact).` },
    ],
    faqs: [
      { question: "What is the cheapest way to get internet from Hotzonex in Juba?", answer: `The lowest price is the one-hour voucher at Gorom, ${ssp(gorom.hour)}. The lowest price per hour is the one-week voucher at Gorom, about ${goromWeekPerHour}.` },
      { question: "Can I use one voucher on two phones?", answer: "No. Each voucher works on one device, so a second phone needs a second voucher." },
      { question: "How much does home internet cost?", answer: "It depends on your location and needs. Contact us for a quote." },
      { question: "Where are the Hotzonex offices?", answer: "Gorom Home Office, Jebel-Iraq Head Office and Jebel-Iraq Sub Office, all in Juba. [See hours and directions](/locations)." },
    ],
  },
  {
    slug: "start-wifi-voucher-business-south-sudan",
    title: "How to Start a WiFi Voucher Business in South Sudan with MikroTik",
    seoTitle: "Start a WiFi Voucher Business in South Sudan with MikroTik",
    description:
      "A step-by-step guide to selling WiFi vouchers in Juba and across South Sudan: internet source, MikroTik router, plans, prices, cashiers and daily cash control.",
    blocks: [
      { type: "p", text: "To sell WiFi vouchers you need five things: a reliable internet source, permission to resell it, a MikroTik router, WiFi access points and a way to make and count voucher codes. Start with one small place, prove that people buy, then grow." },
      { type: "h2", text: "What you need" },
      {
        type: "table",
        columns: ["Item", "What it does", "Check first"],
        rows: [
          ["Internet source", "Brings the internet to your place", "Its speed at busy hours, and whether the provider allows resale"],
          ["MikroTik router", "Controls who is online, for how long and how fast", "It runs RouterOS 7 and can serve your number of users"],
          ["Access points", "Spread the WiFi to your customers", "They cover the places where people sit"],
          ["Backup power", "Keeps the WiFi on when electricity fails", "It carries the internet equipment, router and access points together"],
          ["Voucher software", "Makes codes, prints cards and counts sales", "It shows what each seller sold"],
        ],
      },
      { type: "h2", text: "Step 1: Choose the place" },
      { type: "p", text: "Look for places where people stay for a while: shops, cafés, schools, hostels, markets and busy living areas. Spend a day there and count the people. Ask what they pay for internet now and what they use it for." },
      { type: "h2", text: "Step 2: Get permission" },
      { type: "p", text: "Ask your internet provider in writing whether you may resell the service. Rules can change and can differ by place, so ask the relevant authorities which licence or registration your business needs, and get an answer before you start selling." },
      { type: "h2", text: "Step 3: Set up the MikroTik hotspot" },
      { type: "p", text: "The hotspot shows a login page when a customer joins your WiFi. The customer types a voucher code and gets the time they paid for." },
      { type: "p", text: "Change the router's default password, keep RouterOS updated, and test with two phones before you open. If you do not know MikroTik, [Hotzonex can configure it for you](/services/mikrotik-configuration-hotspot)." },
      { type: "h2", text: "Step 4: Make a few simple plans" },
      { type: "p", text: "Start with three or four plans, such as one hour, three hours, one day and one week. Limit the speed of each user, so one person cannot slow everyone down." },
      { type: "p", text: "Make the rules clear on the card: how long it lasts, whether time runs continuously, and how many devices it allows. Customers come back when a card gives what it promised." },
      { type: "h2", text: "Step 5: Work out your prices" },
      { type: "p", text: "Add up one month of costs: internet, rent, power or fuel, staff and repairs. Divide the total by the cards you expect to sell in the month." },
      { type: "p", text: "For example, if your costs are 900,000 SSP and you expect to sell 600 cards, each card must bring in 1,500 SSP on average just to cover costs. These figures only show the method, so use your own." },
      { type: "h2", text: "Step 6: Sell and control the cash" },
      { type: "p", text: "Give every cashier and agent a separate login. Compare the cash with the sales report every day, before the next shift starts. Write down every unsold, damaged or free card, so missing cash cannot hide behind missing cards." },
      { type: "h2", text: "Step 7: Grow when the numbers say so" },
      { type: "p", text: "Add an access point when people complain about weak signal. Buy more internet speed when it is slow at busy hours. Open a second place only when the first one covers its costs." },
      { type: "h2", text: "Run it from your phone with Hotzonex Cloud" },
      { type: "p", text: `[Hotzonex Cloud](${cloud}) is our own voucher software, made in Juba and used in our own offices. It works with MikroTik routers on RouterOS 7.` },
      {
        type: "ul",
        items: [
          "Sell a card in one tap, and print cards and receipts with your logo.",
          "Give each cashier and agent a login, and see who sold what.",
          "See sales by day, week and month, who is online, and which router is down.",
          "Cards already on the router keep working when the internet to our service is down.",
        ],
      },
      { type: "p", text: `Every new business starts with a free trial, and no payment is needed to start. [Start your free trial](${cloud}/signup).` },
    ],
    faqs: [
      { question: "Do customers need an app?", answer: "No. They join the WiFi and type their code on the login page." },
      { question: "I already use MikroTicket. Can I keep my cards?", answer: "Yes. Hotzonex Cloud reads the cards and profiles already on the router." },
      { question: "Can customers pay by mobile money?", answer: "Yes, if the business sets it up. The customer sends the money and types the transaction ID from the payment SMS, and a cashier checks it before the card is given." },
      { question: "Does it work outside Juba?", answer: "Yes. It works anywhere your MikroTik router has internet." },
    ],
  },
];
