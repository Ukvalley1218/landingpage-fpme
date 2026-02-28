import { useEffect, useState } from "react";
import book from "./assets/img/hero_img.webp";
import bookimage from "./assets/img/bookimage.webp";
import bimg from "./assets/img/back_book.webp";
import work from "./assets/img/work.png";
import img3 from "./assets/img/img3.webp";
import bestseller from "./assets/img/bestseller.png";
import mamata_jain from "./assets/img/mamta_jain.png";
import learn_img from "./assets/img/learn_img.png";
import commercial from "./assets/img/commercial.png";
import mamatajain from "./assets/img/mamatajain1.png";
import group from "./assets/img/group.png";
import logo from "./assets/img/xllogo.webp";
import thought from "./assets/img/thought.png";
import image10 from "./assets/img/background.png";
import add1 from "./assets/img/add1.webp";
import add2 from "./assets/img/add2.webp";
import add3 from "./assets/img/add3.webp";
import backimg from "./assets/img/back_image.png";
import frame from "./assets/img/frame.webp";
import "./App.css";
import ImageGalleryMarquee from "./image_marquee";
import {
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Download,
  FileText,
  Globe,
  Minus,
  Plus,
  Target,
  Play,
  X,
} from "lucide-react";
import { useLocation } from "react-router-dom";

function Landing_page() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [pricing, setPricing] = useState({ symbol: "$", amount: "4.99", discount: "5.99" });
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 30,
    seconds: 23,
  });
    const location = useLocation();
  const params = new URLSearchParams(location.search);
  
// 📌 GET VALUES
const reference = params.get("reference") || "direct";
const utm_source = params.get("utm_source") || sessionStorage.getItem("utm_source") || null;
const utm_medium = params.get("utm_medium") || sessionStorage.getItem("utm_medium") || null;
const utm_campaign = params.get("utm_campaign") || sessionStorage.getItem("utm_campaign") || null;
const utm_content = params.get("utm_content") || sessionStorage.getItem("utm_content") || null;

// 📌 STORE IN SESSION
sessionStorage.setItem("reference", reference);
if (utm_source) sessionStorage.setItem("utm_source", utm_source);
if (utm_medium) sessionStorage.setItem("utm_medium", utm_medium);
if (utm_campaign) sessionStorage.setItem("utm_campaign", utm_campaign);
if (utm_content) sessionStorage.setItem("utm_content", utm_content);

// use ref value
const ref = sessionStorage.getItem("reference") || "direct";

  // optional: store for later use
  sessionStorage.setItem("reference", reference);

  const featuresLeft = [
    "Explores how FDI has shaped the UAE's property market and overall economic transformation.",
    "Traces the evolution of UAE's property sector from emerging market to global investment hub.",
    "Presents in-depth case studies from Dubai, Abu Dhabi, and other emirates to show practical impact.",
  ];

  const featuresRight = [
    "Analyses real-world data and policies that attracted billions in international real estate investments.",
    "Highlights visionary government reforms that built investor confidence and sustainable growth.",
    "Equips investors, students, and policymakers with insights to understand and leverage FDI dynamics.",
  ];

  const faqs = [
    {
      question: "What is the main focus of this book?",
      answer:
        "The book explores how Foreign Direct Investment (FDI) has driven the UAE's economic transformation revealing the link between policy, global capital, and real estate growth.",
    },
    {
      question: "Who should read this book?",
      answer:
        "Ideal for investors, students, economists, policymakers, and real estate professionals who want to understand how visionary leadership and FDI shape global markets.",
    },
    {
      question: "Does the book include real case studies?",
      answer:
        "Yes, it features in-depth case studies from Dubai, Abu Dhabi, and other emirates, showing how international investment translated into real-world development.",
    },
    {
      question: "Is it suitable for beginners?",
      answer:
        "Absolutely, The book simplifies complex financial concepts into clear, practical insights, making it accessible to readers of all experience levels.",
    },
    {
      question: "How is this book different from other real estate guides?",
      answer:
        "Unlike typical property or investment books, this one blends academic research, policy analysis, and real-world case studies to provide a complete picture of global investment impact.",
    },
    {
      question: "Where can I get the book?",
      answer:
        "Available in India and UAE in both physical and digital formats. You can get your copy directly through our official website or Amazon.",
    },
    {
      question: "Why should I trust this author?",
      answer:
        "Authored by Dr. Mamata Dhiraj Jain, a global speaker and thought leader in real estate and FDI, the book is grounded in years of academic study and real-world insight",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    // Detect user location and set pricing
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        const country = data.country_code;
        if (country === "IN") setPricing({ symbol: "₹", amount: "99", discount: "199" });
        else if (country === "AE") setPricing({ symbol: "AED", amount: "9", discount: "19" });
        else setPricing({ symbol: "$", amount: "4.99", discount: "5.99" });
      })
      .catch(() => setPricing({ symbol: "$", amount: "4.99", discount: "5.99" }));

    // Countdown timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const testimonials = [
    {
      name: "Rohit Mehra",
      location: "Delhi, India",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },

      text: `"A must-read for anyone looking to understand how real estate can create sustainable income while preserving family wealth across generations. The book is practical, insightful, and filled with actionable strategies."`,
    },
    {
      name: "Ayesha Al Mizmouri",
      location: "Abu Dhabi, UAE",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"FDI And Property Market Evolution bridges the gap between theory and practice. It helped us rethink our property allocation strategy with our family values and long-term goals."`,
    },
    {
      name: "Jonathan Clark",
      location: "London, UK",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"This book is a comprehensive guide for family offices and HNIs alike. Remarkable insights on taxation, due diligence, and governance structures for structuring real estate investments effectively."`,
    },
    {
      name: "Omar Al Farsi",
      location: "Dubai, UAE",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"The practical simplicity of this book is unmatched. It explains complex real estate formation governance and investment principles while keeping legacy at the core."`,
    },
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"Dr. Mamata Jain has simplified complex concepts without losing depth. I now have a clear framework for evaluating property investments for multi-generational wealth preservation."`,
    },
    {
      name: "Anil Kapoor",
      location: "Singapore",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"I recommend this book to both family members and executives. It provides clear insights on creating predictable income streams while respecting family values and long-term objectives."`,
    },
    {
      name: "Laila Haddad",
      location: "Doha, Qatar",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"Practical and research-backed insights, this book helped our fund understand how to integrate real estate into a diversified family office strategy that spans generations."`,
    },
    {
      name: "Sophia Martinez",
      location: "New York, USA",
      rating: {
        value: 5,
        icon: `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.68323 1.53058C7.71245 1.47155 7.75758 1.42187 7.81353 1.38713C7.86949 1.35239 7.93404 1.33398 7.9999 1.33398C8.06576 1.33398 8.13031 1.35239 8.18626 1.38713C8.24222 1.42187 8.28735 1.47155 8.31656 1.53058L9.85656 4.64991C9.95802 4.85523 10.1078 5.03285 10.293 5.16755C10.4782 5.30225 10.6933 5.38999 10.9199 5.42325L14.3639 5.92725C14.4292 5.9367 14.4905 5.96423 14.5409 6.00671C14.5913 6.0492 14.6288 6.10495 14.6492 6.16765C14.6696 6.23036 14.6721 6.29752 14.6563 6.36154C14.6405 6.42556 14.6071 6.48388 14.5599 6.52991L12.0692 8.95525C11.905 9.11531 11.7821 9.3129 11.7111 9.531C11.6402 9.7491 11.6233 9.98117 11.6619 10.2072L12.2499 13.6339C12.2614 13.6991 12.2544 13.7663 12.2296 13.8277C12.2048 13.8891 12.1632 13.9423 12.1096 13.9812C12.056 14.0202 11.9925 14.0432 11.9265 14.0478C11.8604 14.0524 11.7944 14.0384 11.7359 14.0072L8.65723 12.3886C8.45438 12.2821 8.22868 12.2264 7.99956 12.2264C7.77044 12.2264 7.54475 12.2821 7.3419 12.3886L4.2639 14.0072C4.20545 14.0382 4.1395 14.0521 4.07353 14.0474C4.00757 14.0427 3.94424 14.0196 3.89076 13.9807C3.83728 13.9418 3.79579 13.8887 3.771 13.8274C3.74622 13.7661 3.73914 13.699 3.75056 13.6339L4.3379 10.2079C4.37669 9.98174 4.35989 9.74951 4.28892 9.53128C4.21796 9.31304 4.09497 9.11535 3.93056 8.95525L1.4399 6.53058C1.39229 6.4846 1.35856 6.42618 1.34254 6.36196C1.32652 6.29775 1.32886 6.23033 1.34928 6.16737C1.36971 6.10442 1.40741 6.04847 1.45808 6.0059C1.50876 5.96333 1.57037 5.93585 1.6359 5.92658L5.07923 5.42325C5.30607 5.39025 5.52149 5.30262 5.70695 5.1679C5.89242 5.03319 6.04237 4.85543 6.1439 4.64991L7.68323 1.53058Z" 
        fill="#FFD700" stroke="#FFD700" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `
      },
      text: `"A must for anyone managing family real estate assets. It's simple, powerful, and structured around family continuity and growth."`,
    },
  ];

  const links = [
    {
      id: 1,
      link: "About the Book",
      src: "#about-book",
    },
    {
      id: 2,
      link: "About the Author",
      src: "#about-author",
    },
    {
      id: 3,
      link: "Reader Reviews",
      src: "#reader-reviews",
    },
    {
      id: 4,
      link: "FAQs",
      src: "#faqs",
    },
  ];

  const chapters = [
    {
      number: "01",
      title: "The Power of Foreign Direct Investment",
      description:
        "Understand the core principles of FDI and how global capital flows drive national growth and opportunity.",
    },
    {
      number: "02",
      title: "The UAE's Economic Transformation Journey",
      description:
        "Explore how visionary planning and strategic reforms positioned the UAE as a global investment hub.",
    },
    {
      number: "03",
      title: "Policy Frameworks & Governance",
      description:
        "Uncover the government initiatives, regulations, and incentives that built investor confidence and market stability.",
    },
    {
      number: "04",
      title: " Real Estate Growth & Development Patterns",
      description:
        "Analyse how property markets evolved through FDI influence — from early infrastructure to smart cities.",
    },
    {
      number: "05",
      title: "Case Studies: Dubai, Abu Dhabi & Beyond",
      description:
        "Dive into real-world examples showcasing how each emirate leveraged FDI to achieve sustainable development.",
    },
    {
      number: "06",
      title: "The Road Ahead — UAE 2040 Vision",
      description:
        "Gain insights into the nation's long-term economic goals, future opportunities, and global competitiveness.",
    },
  ];

  const whoisfor = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25.2809 16.5001C28.4584 12.0386 30.0788 7.42763 27.8255 5.17435C25.5722 2.92107 20.9613 4.54142 16.4998 7.71896C12.0384 4.54142 7.42739 2.92107 5.17411 5.17435C2.92082 7.42763 4.54118 12.0386 7.71872 16.5001C4.54118 20.9615 2.92082 25.5725 5.17411 27.8258C5.89985 28.5515 6.86922 28.8751 7.99844 28.8751C10.3806 28.8751 13.4744 27.4352 16.5063 25.2811C19.5252 27.4352 22.619 28.8751 25.0076 28.8751C26.1368 28.8751 27.1075 28.5502 27.832 27.8258C30.0788 25.5725 28.4584 20.9615 25.2809 16.5001ZM26.3676 6.63228C27.3524 7.61712 26.6873 10.8088 23.9802 14.7895C23.1238 13.7293 22.2121 12.7151 21.2487 11.7511C20.2846 10.7891 19.2704 9.87863 18.2104 9.02349C22.191 6.31646 25.3827 5.64615 26.3676 6.63228ZM22.7247 16.5001C21.8125 17.654 20.8328 18.7529 19.7908 19.791C18.7526 20.8331 17.6537 21.8128 16.4998 22.7249C15.3459 21.8128 14.247 20.8331 13.2088 19.791C12.1668 18.7529 11.1871 17.654 10.2749 16.5001C12.105 14.1939 14.1936 12.1053 16.4998 10.2752C17.6537 11.1873 18.7526 12.167 19.7908 13.2091C20.8328 14.2472 21.8125 15.3461 22.7247 16.5001ZM6.63204 6.63228C6.91563 6.3474 7.38356 6.20044 8.00102 6.20044C9.52469 6.20044 11.9572 7.0899 14.7879 9.02349C13.7289 9.87933 12.7152 10.7898 11.7509 11.7511C10.7889 12.7152 9.87839 13.7294 9.02325 14.7895C6.31622 10.8088 5.64719 7.61712 6.63204 6.63228ZM6.63204 26.3678C5.64719 25.383 6.31622 22.1913 9.02325 18.2106C9.87964 19.2708 10.7914 20.285 11.7548 21.249C12.7182 22.2102 13.7311 23.1207 14.7892 23.9766C10.8086 26.6836 7.61688 27.354 6.63204 26.3678ZM26.3676 26.3678C25.3827 27.354 22.191 26.6875 18.2104 23.9805C19.27 23.1234 20.2841 22.2116 21.2487 21.249C22.2107 20.2849 23.1212 19.2707 23.9764 18.2106C26.6834 22.1913 27.3524 25.383 26.3676 26.3678ZM18.0467 16.5001C18.0467 16.806 17.956 17.1051 17.786 17.3595C17.616 17.6138 17.3744 17.8121 17.0918 17.9292C16.8091 18.0463 16.4981 18.0769 16.198 18.0172C15.898 17.9575 15.6223 17.8102 15.406 17.5939C15.1897 17.3775 15.0423 17.1019 14.9827 16.8018C14.923 16.5018 14.9536 16.1907 15.0707 15.9081C15.1878 15.6254 15.386 15.3838 15.6404 15.2139C15.8948 15.0439 16.1939 14.9532 16.4998 14.9532C16.9101 14.9532 17.3035 15.1162 17.5936 15.4062C17.8837 15.6963 18.0467 16.0898 18.0467 16.5001Z" fill="#5B3EA8" />
        </svg>

      ),

      title: "High-Net-Worth Individuals (HNWIs)",
      desc: "Preserve and grow wealth through long-term real estate strategies:",
      points: [
        "Portfolio diversification",
        "Predictable income creation",
        "Legacy-focused investments",
      ],
    },
    {
      icon: <Globe className="w-6 h-6 text-[#5B3EA8]" />,
      title: "Global Real Estate Investors",
      desc: "Understand UAE's investment framework and future growth potential:",
      points: [
        "Market entry strategies",
        "Investment-friendly policy insights",
        "Cross-border wealth opportunities",
      ],
    },
    {
      icon: <Target className="w-6 h-6 text-[#5B3EA8]" />,
      title: "Students & Researchers",
      desc: "Gain academic and practical knowledge of FDI and its real-world applications:",
      points: [
        "Simplified theory to practice connection",
        "Data-backed market insights",
        "Ideal for dissertations and policy studies",
      ],
    },
    {
      icon: (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 30 34" fill="none">
        <path d="M0.75 0.75H22.9167C25.9028 0.75 27.3943 0.75 28.3222 1.67783C29.25 2.60567 29.25 4.09717 29.25 7.08333V16.5833C29.25 19.5695 29.25 21.061 28.3222 21.9888C27.3943 22.9167 25.9028 22.9167 22.9167 22.9167H11.8333M13.4167 7.875H22.9167M0.75 24.5V18.1667C0.75 16.6736 0.75 15.9278 1.21392 15.4639C1.67783 15 2.42358 15 3.91667 15H7.08333M0.75 24.5H7.08333M0.75 24.5V32.4167M7.08333 15V24.5M7.08333 15H16.5833M7.08333 24.5V32.4167" stroke="url(#paint0_linear_3223_1150)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        <defs>
          <linearGradient id="paint0_linear_3223_1150" x1="15" y1="0.75" x2="15" y2="32.4167" gradientUnits="userSpaceOnUse">
            <stop stop-color="#5B3EA8" />
            <stop offset="1" stop-color="#3A2770" />
          </linearGradient>
        </defs>
      </svg>),
      title: "Entrepreneurs & Business Owners",
      desc: "Discover how FDI can influence and inspire business expansion in global markets:",
      points: [
        "Strategic investment alignment",
        "Access to global networks",
        "Long-term business scaling",
      ],
    },
    {
      icon: (<svg width="24" height="24" viewBox="0 0 36 37" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_8446_1851)">
          <path d="M35.2891 14.253H31.3628L24.6831 4.96202C24.4807 4.6813 24.2173 4.45117 23.9131 4.2893C23.6089 4.12744 23.2721 4.03814 22.9284 4.02826C22.5847 4.01839 22.2433 4.0882 21.9305 4.23234C21.6177 4.37648 21.3418 4.59111 21.1239 4.85975L19.3169 6.97619L19.2887 7.00886C19.184 7.14172 19.051 7.24902 18.8996 7.32277C18.7481 7.39652 18.5822 7.43482 18.4141 7.43482C18.2459 7.43482 18.08 7.39652 17.9285 7.32277C17.7771 7.24902 17.6441 7.14172 17.5394 7.00886L17.5112 6.97619L15.7042 4.85975C15.4863 4.59111 15.2104 4.37648 14.8976 4.23234C14.5848 4.0882 14.2434 4.01839 13.8998 4.02826C13.5561 4.03814 13.2192 4.12744 12.915 4.2893C12.6108 4.45117 12.3474 4.6813 12.145 4.96202L5.46531 14.253H1.53906C1.24069 14.253 0.954546 14.3728 0.743567 14.5859C0.532589 14.799 0.414063 15.088 0.414062 15.3894C0.414063 15.6908 0.532589 15.9798 0.743567 16.1929C0.954546 16.406 1.24069 16.5257 1.53906 16.5257H35.2891C35.5874 16.5257 35.8736 16.406 36.0846 16.1929C36.2955 15.9798 36.4141 15.6908 36.4141 15.3894C36.4141 15.088 36.2955 14.799 36.0846 14.5859C35.8736 14.3728 35.5874 14.253 35.2891 14.253ZM13.9619 6.29864L13.9886 6.33131L15.7956 8.44633C16.1121 8.8394 16.5113 9.15628 16.9643 9.37391C17.4172 9.59155 17.9125 9.70448 18.4141 9.70448C18.9156 9.70448 19.4109 9.59155 19.8639 9.37391C20.3168 9.15628 20.716 8.8394 21.0325 8.44633L22.8395 6.33131C22.848 6.31995 22.8536 6.31001 22.8634 6.29864L28.5813 14.253H8.24547L13.9619 6.29864ZM25.7266 18.7984C24.4815 18.7987 23.2801 19.2624 22.3522 20.1009C21.4242 20.9394 20.8347 22.0939 20.6964 23.3438H16.1317C15.9931 22.0951 15.4041 20.9417 14.4771 20.1036C13.5502 19.2656 12.3503 18.8016 11.1063 18.8002C9.86229 18.7989 8.66135 19.2602 7.73262 20.0962C6.8039 20.9322 6.21242 22.0843 6.07106 23.3327C5.9297 24.5811 6.24835 25.8384 6.96621 26.8646C7.68407 27.8908 8.75088 28.6141 9.96305 28.8965C11.1752 29.1789 12.4479 29.0006 13.5382 28.3956C14.6285 27.7906 15.4602 26.8013 15.8744 25.6165H20.9538C21.2631 26.5004 21.8071 27.2813 22.5262 27.874C23.2453 28.4667 24.1119 28.8482 25.0312 28.977C25.9506 29.1058 26.8873 28.9769 27.7389 28.6042C28.5906 28.2316 29.3244 27.6297 29.8603 26.8642C30.3961 26.0987 30.7133 25.1992 30.7772 24.264C30.8411 23.3287 30.6492 22.3937 30.2225 21.5612C29.7959 20.7286 29.1508 20.0306 28.3579 19.5433C27.565 19.0561 26.6547 18.7984 25.7266 18.7984ZM11.1016 26.7528C10.5453 26.7528 10.0015 26.5862 9.53902 26.2741C9.07651 25.9619 8.71602 25.5182 8.50315 24.9991C8.29028 24.48 8.23458 23.9088 8.3431 23.3577C8.45162 22.8067 8.71949 22.3005 9.11282 21.9032C9.50616 21.5059 10.0073 21.2353 10.5529 21.1257C11.0984 21.0161 11.6639 21.0723 12.1779 21.2874C12.6918 21.5024 13.131 21.8665 13.4401 22.3337C13.7491 22.8008 13.9141 23.3501 13.9141 23.912C13.9141 24.285 13.8413 24.6544 13.7 24.9991C13.5586 25.3438 13.3515 25.657 13.0903 25.9208C12.8291 26.1846 12.5191 26.3938 12.1779 26.5366C11.8366 26.6793 11.4709 26.7528 11.1016 26.7528ZM25.7266 26.7528C25.1703 26.7528 24.6265 26.5862 24.164 26.2741C23.7015 25.9619 23.341 25.5182 23.1282 24.9991C22.9153 24.48 22.8596 23.9088 22.9681 23.3577C23.0766 22.8067 23.3445 22.3005 23.7378 21.9032C24.1312 21.5059 24.6323 21.2353 25.1779 21.1257C25.7234 21.0161 26.2889 21.0723 26.8029 21.2874C27.3168 21.5024 27.756 21.8665 28.0651 22.3337C28.3741 22.8008 28.5391 23.3501 28.5391 23.912C28.5391 24.6654 28.2427 25.388 27.7153 25.9208C27.1879 26.4535 26.4725 26.7528 25.7266 26.7528Z" fill="#5B3EA8" />
        </g>
        <defs>
          <clipPath id="clip0_8446_1851">
            <rect width="36" height="37" fill="white" />
          </clipPath>
        </defs>
      </svg>
      ),
      title: "Policy Makers & Economists",
      desc: "Learn from UAE's successful FDI models to shape sustainable national growth:",
      points: [
        "Governance frameworks",
        "Economic diversification approaches",
        "Vision-driven development insights",
      ],
    },
  ];

  const COLORS = {
    gold: "#5B3EA8",
    goldLight: "#5B3EA8",
    goldGradient: "#5B3EA80D",
    white: "#fff",
    textDark: "#151515",
    textBody: "rgba(13,13,13,1)",
    background: "#fff",
    buttonShadow: "0 3px 8px rgba(29,26,11,0.13)",
    featureShadow: "0 1px 4px rgba(0,0,0,0.04)",
  };

  const learnings = [
    {
      title: "The Core Concepts of FDI:",
      body: "Understand how global capital influences national economic growth.",
    },
    {
      title: "UAE's Investment Journey:",
      body: "Explore how visionary leadership turned the UAE into an investor magnet.",
    },
    {
      title: "Policy Frameworks & Regulations:",
      body: "Learn the laws, reforms, and incentives driving real estate expansion.",
    },
    {
      title: "The Role of Free Zones:",
      body: "Discover how strategic zones revolutionised business and property ownership.",
    },
    {
      title: "Trends & Data Insights:",
      body: "Analyse patterns in FDI inflows, property values, and post-pandemic recovery.",
    },
    {
      title: "Comparative Case Studies:",
      body: "Study the transformation of key emirates like Dubai and Abu Dhabi.",
    },
    {
      title: "Sustainability & Smart Growth:",
      body: "Understand how green vision and long-term planning shape investment.",
    },
    {
      title: "Global Lessons for Investors:",
      body: "Gain actionable insights to apply FDI principles in other emerging markets."
    }

  ];

  const visibleTestimonials = () => {
    const next = (currentIndex + 1) % testimonials.length;
    return [testimonials[currentIndex], testimonials[next]];
  };
   const messages = [
  { text: "Limited Stock", icon: "🛒" },
  { text: "Fast Delivery", icon: "🚚" },
  { text: "Bestseller Book", icon: "⭐" },
  { text: "10,000+ Readers", icon: "📚" },
  { text: "Ships Worldwide", icon: "🌍" },
  { text: "Top Rated", icon: "🔥" },
  { text: "Entrepreneur's Pick", icon: "💼" },
  { text: "Instant eBook Access", icon: "⚡" }
];

const MarqueeContent = () => {
  return (
    <>
      {messages.map((item, index) => (
        <span
          key={index}
          className="inline-flex items-center text-yellow mx-6 font-medium hover:-translate-y-0.5  transition-transform whitespace-nowrap"
        >
          <span className="text-lg">{item.icon}</span>
          <span className="ml-2 font-semibold">{item.text}</span>
        </span>
      ))}
    </>
  );
};

  const CTA_button = () => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-[50px] px-4">
        {/* Hardcopy Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/fpme/checkout?type=hardcopy&reference=${ref}`)
          }
          className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#5B3EA8] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] w-full sm:w-auto box 
          box-shadow shadow-2xl"

        >
          <span className="cta-text">📘 Get Your Hard Copy Now</span>
        </button>

        {/* eBook Button */}
        <button
          onClick={() =>
            (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
          }
           className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#5B3EA8] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] w-full sm:w-auto box 
          box-shadow shadow-2xl"
        >

          <span className="cta-text">📥 Get Your Digital Copy Now</span>
        </button>
      </div>
    );
  };

  return (
    <>
      {/* 🟡 Marquee Section */}
      <div className="overflow-hidden whitespace-nowrap bg-gradient-to-b from-[#734BDB] to-[#3A2770] text-white shadow-md py-2 text-sm sm:text-base">
        <style>
          {`
            @keyframes heartbeat {
              0%, 100% { transform: scale(1); }
              25% { transform: scale(1.05); }
              50% { transform: scale(1); }
              75% { transform: scale(1.05); }
            }
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              display: inline-flex;
              animation: marquee 15s linear infinite;
            }
            @keyframes gradientShift {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            @keyframes float {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-6px); }
            }
            @keyframes ripple {
              0% { transform: scale(0); opacity: 0.8; }
              100% { transform: scale(3); opacity: 0; }
            }
            .cta-dynamic {
              position: relative;
              overflow: hidden;
              background: linear-gradient(270deg, #fffeca, #fff97a, #fff559, #fffd69, #fffeca);
              background-size: 400% 400%;
              // animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
              color: #000;
              font-weight: 600;
              padding: 0.8rem 1.8rem;
              border-radius: 0.75rem;
              font-size: 1rem;
              transition: all 0.4s ease;
              box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
              cursor: pointer;
            }
            .cta-dynamic:hover {
              box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
            }
            .cta-dynamic::after {
              content: "";
              position: absolute;
              top: 50%;
              left: 50%;
              width: 20px;
              height: 20px;
              background: rgba(255, 255, 255, 0.6);
              border-radius: 50%;
              // transform: translate(-50%, -50%) scale(0);
              opacity: 0;
              pointer-events: none;
            }
            .cta-dynamic:hover::after {
              animation: ripple 0.6s ease-out;
              opacity: 1;
            }
            .cta-text {
              animation: heartbeat 1s ease-in-out infinite;
              display: inline-block;
            }
            .cta-dynamic-footer {
              position: relative;
              overflow: hidden;
              background: linear-gradient(270deg, #FFD700, #FFD700, #fff559, #fffd69, #fffeca);
              background-size: 400% 400%;
              animation: gradientShift 6s ease infinite, float 3s ease-in-out infinite;
              color: #000;
              font-weight: 600;
              padding: 0.5rem 1.0rem;
              border-radius: 0.75rem;
              font-size: 1rem;
              transition: all 0.4s ease;
              box-shadow: 0 8px 20px rgba(255, 255, 80, 0.4);
              // cursor: pointer;
            }
            .cta-dynamic-footer:hover {
              transform: scale(1.05) translateY(-4px);
              box-shadow: 0 10px 30px rgba(255, 255, 150, 0.8);
            }
            .cta-dynamic-footer::after {
              content: "";
              position: absolute;
              top: 50%;
              left: 50%;
              width: 20px;
              height: 20px;
              background: rgba(255, 255, 255, 0.6);
              border-radius: 50%;
              transform: translate(-50%, -50%) scale(0);
              opacity: 0;
              pointer-events: none;
            }
            .cta-dynamic-footer:hover::after {
              animation: ripple 0.6s ease-out;
              opacity: 1;
            }

            /* Mobile specific styles */
            @media (max-width: 768px) {
              .cta-dynamic {
                padding: 0.7rem 2.8rem;
                font-size: 0.9rem;
              }
              .hero-buttons {
                flex-direction: column;
                gap: 12px;
              }
              .hero-buttons button {
                width: 100%;
                justify-content: center;
              }
            }
          `}
        </style>

       <div className="flex items-center  gap-2 text-[14px] sm:text-[16px] md:text-[18px] font-medium overflow-hidden py-2 ">
  <div className="animate-marquee inline-flex whitespace-nowrap">
    {[...Array(3)].map((_, i) => (
      <MarqueeContent key={i} />
    ))}
  </div>
  
  <style>{`
    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-33.333%);
      }
    }

    .animate-marquee {
      animation: marquee 25s linear infinite;
    }

    .animate-marquee:hover {
      animation-play-state: paused;
    }
  `}</style>
</div>
      </div>

      {/* 🟢 Hero Section */}
      <section className="bg-gradient-to-b from-[#5B3EA8] to-[#3A2770]">
        <div className="lg:pl-15 p-5 lg:p-0 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Side */}
          <div className="text-white space-y-5 md:space-y-6 text-center lg:text-left">
            <h1 className="text-[32px] sm:text-[40px] md:text-[50px] font-serif lg:text-[45px] font-bold leading-snug">
             Discover how the UAE became a
              <span className="text-[#FFD700]"> Global Magnet for Property Investment</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-200 mx-auto md:mx-0">
              Build Smarter, Lease Strategically, And Prosper Endlessly Your
              Roadmap To Effortless Success In Real Estate.
            </p>

            {/* CTA Button */}
            <div className="lg:flex gap-7">
              <div className="flex justify-center lg:justify-start lg:mb-0 mb-5">
                <button onClick={() =>
                  (window.location.href = `/books/fpme/checkout?type=hardcopy&reference=${ref}`)
                } className="cta-dynamic flex items-center gap-2">
                  <span className="cta-text">📘 Get Your Hard Copy Now</span>
                </button>
              </div>

              <div className="flex justify-center lg:justify-start">
                <button onClick={() =>
                  (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
                } className="cta-dynamic flex items-center gap-2">
                  <span className="cta-text text-black font-semibold" >
                    📥 Get Your Digital Copy Now
                  </span>
                </button>
              </div>
            </div>
<span>
            <img loading="lazy" src={bestseller} className="mt-10" alt="Bestseller" /></span>
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex justify-center lg:justify-end">
            <img loading="lazy"
              src={book}
              alt="Commercial Rental Cash Flow Simplified Book"
              className="w-[240px] sm:w-[300px] md:w-[380px] lg:w-[600px] drop-shadow-2xl transition-transform duration-300"
            />
          </div>
        </div>
      </section>

      {/* Work Section */}
      {/* <section className="shadow-2xl">
        <img loading="lazy" src={work} alt="Work" className="w-full" />
      </section> */}

      {/* Book Features Section */}
 <section>
        <div
          className="book-features-root"
          style={{
            background: COLORS.background,
            padding: "40px 0 30px 0",
            width: "100%",
            textAlign: "center",
          }}
        >
          <style>
            {`
              /* Mobile Responsive Styles */
              @media (max-width: 768px) {
                .book-features-root { padding: 40px 0 30px 0 !important; }
                .bf-heading { font-size: 1.8rem !important; line-height: 1.2 !important; padding: 0 15px !important; margin-bottom: 16px !important; }
                .bf-subheading { font-size: 1rem !important; line-height: 1.4 !important; padding: 0 15px !important; margin-bottom: 2px !important; max-width: 95vw !important; }
                .bf-content-layout { flex-direction: column !important; gap: 2px !important; padding: 0 15px !important; }
                .bf-feature-column { align-items: center !important; width: 100% !important; }
                .bf-feature-box { width: 95vw !important; max-width: 400px !important; height: auto !important; min-height: 70px !important; padding: 15px 12px !important; font-size: 14px !important; line-height: 1.4 !important; margin-bottom: 12px !important; }
                .bf-feature-icon { width: 20px !important; height: 20px !important; min-width: 20px !important; min-height: 20px !important; font-size: 12px !important; margin-right: 12px !important; margin-left: 8px !important; border-radius: 50% !important; }
                .bf-book-image { width: 200px !important; height: 325px !important; order: -1 !important; margin-bottom: 20px !important; }
                .bf-book-image img { width: 180px !important; height: 300px !important; }
                .bf-cta-button { margin-top: 20px !important; padding: 0 15px !important; }
                .bf-button { font-size: 16px !important; padding: 12px 30px !important; gap: 10px !important; }
                .bf-button svg { font-size: 20px !important; margin-right: 8px !important; }
              }
              @media (max-width: 380px) {
                .bf-heading { font-size: 1.5rem !important; }
                .bf-subheading { font-size: 0.9rem !important; }
                .bf-feature-box { font-size: 13px !important; min-height: 65px !important; padding: 12px 10px !important; }
                .bf-book-image { width: 180px !important; height: 290px !important; }
                .bf-book-image img { width: 160px !important; height: 270px !important; }
                .bf-button { font-size: 14px !important; padding: 10px 25px !important; }
              }
              
              /* iPad Air and Tablet Portrait - 769px to 1024px */
              @media (min-width: 769px) and (max-width: 1024px) {
                .book-features-root { padding: 60px 0 40px 0 !important; }
                .bf-heading { font-size: 2.5rem !important; line-height: 1.2 !important; margin-bottom: 16px !important; padding: 0 20px !important; }
                .bf-subheading { font-size: 1.1rem !important; line-height: 1.5 !important; max-width: 90% !important; margin-bottom: 30px !important; padding: 0 20px !important; }
                .bf-content-layout { 
                  flex-direction: column !important; 
                  gap: 0px !important; 
                  padding: 0 30px !important;
                  align-items: center !important;
                }
                .bf-feature-column { 
                  align-items: center !important; 
                  width: 100% !important;
                  order: 2 !important;
                }
                .bf-feature-column:first-child { 
                  align-items: center !important; 
                }
                .bf-feature-box { 
                  width: 100% !important;
                  max-width: 600px !important;
                  height: auto !important;
                  min-height: 80px !important;
                  font-size: 16px !important; 
                  line-height: 24px !important; 
                  margin-bottom: 16px !important; 
                  padding: 16px 20px !important;
                  box-sizing: border-box !important;
                }
                .bf-feature-icon { 
                  width: 24px !important; 
                  height: 24px !important; 
                  min-width: 24px !important;
                  min-height: 24px !important;
                  font-size: 14px !important; 
                  margin-right: 14px !important; 
                  margin-left: 0px !important; 
                  border-radius: 50% !important;
                  flex-shrink: 0 !important;
                }
                .bf-book-image { 
                  width: 300px !important; 
                  height: auto !important; 
                  order: 1 !important; 
                  margin: 0 auto 40px auto !important;
                  flex-shrink: 0 !important;
                }
                .bf-book-image img { 
                  width: 300px !important; 
                  height: auto !important;
                  max-height: 450px !important;
                  object-fit: contain !important;
                }
                .bf-cta-button { margin-top: 30px !important; }
                .bf-button { font-size: 18px !important; padding: 14px 45px !important; gap: 12px !important; }
                .bf-button svg { font-size: 22px !important; margin-right: 10px !important; }
              }
              
              /* Desktop - 1025px and above */
              @media (min-width: 1025px) {
                .book-features-root { padding: 80px 0 60px 0 !important; }
                .bf-heading { font-size: 53px !important; line-height: 100% !important; margin-bottom: 2px !important; }
                .bf-subheading { font-size: 20px !important; line-height: 28px !important; max-width: 898px !important; margin-bottom: 0px !important; }
                .bf-content-layout { 
                  flex-direction: row !important; 
                  max-width: 1400px !important; 
                  gap: 30px !important; 
                  padding: 0 40px !important;
                  margin: 0 auto !important;
                }
                .bf-feature-column { 
                  align-items: flex-start !important; 
                  width: auto !important;
                  flex: 1 !important;
                }
                .bf-feature-column:first-child { 
                  align-items: flex-end !important; 
                }
                .bf-feature-box { 
                  width: 100% !important;
                  max-width: 420px !important;
                  height: auto !important;
                  min-height: 82px !important;
                  font-size: 18px !important; 
                  line-height: 26px !important; 
                  margin-bottom: 18px !important; 
                  padding: 16px 20px !important;
                  box-sizing: border-box !important;
                }
                .bf-feature-icon { 
                  width: 24px !important; 
                  height: 24px !important; 
                  min-width: 24px !important;
                  min-height: 24px !important;
                  font-size: 16px !important; 
                  margin-right: 16px !important; 
                  margin-left: 0px !important; 
                  border-radius: 50% !important;
                  flex-shrink: 0 !important;
                }
                .bf-book-image { 
                  width: 280px !important; 
                  height: auto !important; 
                  order: 0 !important; 
                  margin: 0 !important;
                  flex-shrink: 0 !important;
                }
                .bf-book-image img { 
                  width: 280px !important; 
                  height: auto !important;
                  max-height: 500px !important;
                  object-fit: contain !important;
                }
                .bf-cta-button { margin-top: 15px !important; }
                .bf-button { font-size: 22px !important; padding: 15px 58px !important; gap: 14px !important; }
                .bf-button svg { font-size: 27px !important; margin-right: 11px !important; }
              }
            `}
          </style>

          {/* Heading */}
          <div id="about-book" style={{ marginBottom: 14 }}>
            <div
              className="bf-heading"
              style={{
                fontFamily: "Tinos, serif",
                fontWeight: 700,
                color: COLORS.textDark,
              }}
            >
              What is the{" "}
              <span style={{ color: COLORS.gold }}>
                FDI & Property Market Evolution Book
              </span>
              <br />
              <span style={{ color: COLORS.textDark }}> All About?</span>
            </div>
          </div>

          {/* Subheading */}
          <div
            className="bf-subheading"
            style={{
              fontFamily: "Inter, sans-serif",
              fontWeight: 400,
              color: COLORS.textBody,
              letterSpacing: "0px",
              textAlign: "center",
              margin: "0 auto",
            }}
          >
            A complete guide to understanding how wealthy families and family
            offices build lasting wealth through real estate.
          </div>

          {/* Features & Book Layout */}
          <div
            className="bf-content-layout "
            style={{
              display: "flex",
              margin: "0 auto",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Left Feature List */}
            <div
              className="bf-feature-column lg:mt-20"
              style={{ display: "flex", flexDirection: "column" }}
            >
              {featuresLeft.map((feature, idx) => (
                <div
                  className="bf-feature-box lg:py-12 lg:pr-[20px]"
                  key={idx}
                  style={{
                    background: COLORS.goldGradient,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    borderBottomLeftRadius: 16,
                    borderBottomRightRadius: 16,
                    borderLeft: `4px solid ${COLORS.goldLight}`,
                    display: "flex",
                    alignItems: "center",
                    boxShadow: COLORS.featureShadow,
                    fontFamily: "Inter, sans-serif",
                    color: COLORS.textBody,
                    fontWeight: 400,
                  }}
                >
                  <span
                    className="bf-feature-icon"
                    style={{
                      width: 24,
                      height: 24,
                      minWidth: 24,
                      minHeight: 24,
                      background: COLORS.goldLight,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: COLORS.white,
                      fontWeight: 700,
                      fontSize: 16,
                      marginRight: 18,
                      marginLeft: 10,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-justify">{feature}</span>
                </div>
              ))}
            </div>

            {/* Book Image */}
            <div
              className="bf-book-image"
              style={{
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 38,
              }}
            >
              <img loading="lazy"
                src={bookimage}
                alt="Dubai Rental Wealth Simplified Book"
                style={{
                  objectFit: "cover",
                  borderRadius: "18px",


                }}
                className=" lg:w-[550px] xl:mt-[100px]"
              />
            </div>

            {/* Right Feature List */}
            <div
              className="bf-feature-column  xl:mt-20 "
              style={{ display: "flex", flexDirection: "column" }}
            >
              {featuresRight.map((feature, idx) => (
                <div
                  className="bf-feature-box  lg:py-12 lg:pr-[20px]"
                  key={idx}
                  style={{
                    background: COLORS.goldGradient,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    borderBottomLeftRadius: 16,
                    borderBottomRightRadius: 16,
                    borderLeft: `4px solid ${COLORS.goldLight}`,
                    display: "flex",
                    alignItems: "center",
                    boxShadow: COLORS.featureShadow,
                    fontFamily: "Inter, sans-serif",
                    color: COLORS.textBody,
                    fontWeight: 400,
                  }}
                >
                  <span
                    className="bf-feature-icon"
                    style={{
                      width: 24,
                      height: 24,
                      minWidth: 24,
                      minHeight: 24,
                      background: COLORS.goldLight,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: COLORS.white,
                      fontWeight: 700,
                      fontSize: 16,
                      marginRight: 18,
                      marginLeft: 10,
                    }}
                  >
                    {idx + 4}
                  </span>
                  <span className="text-justify">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="button mt-12 lg:mt-30">
            <CTA_button />
          </div>

        </div>
      </section>

      {/* 📖 What Is Book About Section */}
      <section id="about-author" className="py-10 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="space-y-6 lg:w-[50%] text-center lg:text-left">
              <h2 className="text-black font-serif text-[32px] sm:text-[40px] lg:text-[50px] font-bold leading-tight">
                Meet the <span className="text-[#5B3EA8]">Visionary </span>{" "}
                Behind the Book
              </h2>

              <span className="text-[24px] sm:text-[27px] font-bold text-[#5B3EA8]">
                Dr. Mamata Dhiraj Jain
              </span>

              <ul className="list-disc pl-6 space-y-3 text-[16px] sm:text-[18px] text-black text-left">
                <li>
                  She is a{" "}
                  <strong>Visionary Entrepreneur and Philanthropist</strong>,
                  recognised for her transformative work in Dubai's real estate
                  market.
                </li>

                <li>
                  As the managing director of{" "}
                  <strong><span className="font-nunito">1XL,</span></strong>{" "}
                  she has led the company to become a pioneer in sustainable real estate, blending cutting-edge technology with eco-friendly practices to create impactful infrastructure.

                </li>

                <li>
                  A TEDx Speaker, Dr. Mamata has been honoured with several prestigious awards, including the Iconic Power Couple of the UAE by India Today Group, the NewsX Shakti Award 2025, and the ET Indo Global Leader Award 2025.
                </li>
              </ul>
            </div>

            <div className="flex justify-center lg:justify-end mb-5 lg:mb-0">
              <img loading="lazy"
                src={img3}
                alt="Author"
                className="w-[300px] sm:w-[400px] lg:w-[550px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Information section */}
      <section className="bg-gradient-to-b from-[#5B3EA8] to-[#3A2770] py-10 px-4 sm:px-6 lg:px-16 xl:px-60">
        <center className="text-[28px] sm:text-[32px] lg:text-[40px] text-[#FFD700] font-bold">
          Beyond the Book: A Legacy of Impact
        </center>
        <center className="text-[16px] sm:text-[18px] lg:text-[20px] text-justify text-white mt-5 leading-relaxed">
          Dr. Mamata Dhiraj Jain has been recognised for her academic excellence
          and pioneering innovations in real estate. She earned her{" "}
          <span className="text-[#FFD700] font-bold">PhD in 2025 </span>
          for groundbreaking research on FDI and the evolution of Dubai's Property Market, establishing her as a thought leader in the industry.
          <span className="text-[#FFD700] font-bold"> Through <span className="font-nunito font-bold">1XL</span></span> she has
          <span className="text-[#FFD700] font-bold"> 2 awarded patents and 4 held patents</span> for
          sustainable urban spaces, aiming to transform real estate with
          eco-friendly solutions that empower communities. Beyond business, her
          vision extends to the{" "}
          <span className="text-[#FFD700] font-bold">Jainam Jivika Foundation (JJF), </span>
         where she champions social welfare, education, healthcare and environmental sustainability.

        </center>
        <center className="text-[16px] sm:text-[18px] lg:text-[20px] text-white font-bold mt-5">
          Follow her journey and insights on @MamataJain<span className="font-nunito">1XL</span>
        </center>
        <center className="flex flex-wrap justify-center gap-3 lg:gap-2 mt-8">
          {/* Social media icons */}
          <a
            href="https://www.instagram.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Instagram
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          {/* Other social icons */}
          <a
            href="https://www.linkedin.com/company/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              LinkedIn
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>

          <a
            href="https://www.facebook.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Facebook
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>

          <a
            href="https://www.youtube.com/@MamataJain1XL"
            className="relative group w-8 h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="YouTube"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              YouTube
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>

          <a
            href="https://x.com/MamataJain1XL"
            className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="X"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              X
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <a
            href="https://www.threads.com/@MamataJain1XL"
            className="relative group w-8 h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Threads"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Threads
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 16 16"
            >
              <path
                fill="#fff"
                d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
              />
            </svg>
          </a>

          <a
            href="https://www.pinterest.com/MamataJain1XL/"
            className="relative group w-8 h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Pinterest"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
              Pinterest
            </span>
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
            </svg>
          </a>
        </center>
      </section>

      {/* Image Section */}
      <section className="pt-10 overflow-hidden px-4">
        <ImageGalleryMarquee />
        <center className="">
          <CTA_button />
        </center>
      </section>

      {/* Testimonials Section */}
      <section id="reader-reviews" className="bg-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-[50px] font-serif font-bold text-center text-[#1a1a1a] leading-tight">
            What Readers Are Saying About
            <br />
            <span className="text-[#5B3EA8]">
              {" "}
              FDI & Property Market Evolution Book
            </span>
          </h2>
          <p className="text-center mt-3 text-sm sm:text-[18px]">
            Hear from readers who are redefining how family offices invest, grow, and preserve
            wealth.

          </p>

          {/* Desktop Grid */}
<div className="hidden sm:grid mt-8 lg:mt-12 gap-6 sm:grid-cols-2">
  {testimonials.map((item, index) => (
    <div
      key={index}
      className="relative bg-white border border-gray-100 rounded-2xl shadow-md p-4 sm:p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
                {/* Top-left gradient icon */}
                <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-8 h-8 sm:w-[32px] sm:h-[32px] rounded-4xl flex items-center justify-center bg-gradient-to-br from-[#5B3EA8] to-[#3A2770] shadow-md">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.6654 2C10.3117 2 9.9726 2.14048 9.72256 2.39052C9.47251 2.64057 9.33203 2.97971 9.33203 3.33333V7.33333C9.33203 7.68696 9.47251 8.02609 9.72256 8.27614C9.9726 8.52619 10.3117 8.66667 10.6654 8.66667C10.8422 8.66667 11.0117 8.7369 11.1368 8.86193C11.2618 8.98695 11.332 9.15652 11.332 9.33333V10C11.332 10.3536 11.1916 10.6928 10.9415 10.9428C10.6915 11.1929 10.3523 11.3333 9.9987 11.3333C9.82189 11.3333 9.65232 11.4036 9.52729 11.5286C9.40227 11.6536 9.33203 11.8232 9.33203 12V13.3333C9.33203 13.5101 9.40227 13.6797 9.52729 13.8047C9.65232 13.9298 9.82189 14 9.9987 14C11.0596 14 12.077 13.5786 12.8271 12.8284C13.5773 12.0783 13.9987 11.0609 13.9987 10V3.33333C13.9987 2.97971 13.8582 2.64057 13.6082 2.39052C13.3581 2.14048 13.019 2 12.6654 2H10.6654Z"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M3.33333 2C2.97971 2 2.64057 2.14048 2.39052 2.39052C2.14048 2.64057 2 2.97971 2 3.33333V7.33333C2 7.68696 2.14048 8.02609 2.39052 8.27614C2.64057 8.52619 2.97971 8.66667 3.33333 8.66667C3.51014 8.66667 3.67971 8.7369 3.80474 8.86193C3.92976 8.98695 4 9.15652 4 9.33333V10C4 10.3536 3.85952 10.6928 3.60948 10.9428C3.35943 11.1929 3.02029 11.3333 2.66667 11.3333C2.48986 11.3333 2.32029 11.4036 2.19526 11.5286C2.07024 11.6536 2 11.8232 2 12V13.3333C2 13.5101 2.07024 13.6797 2.19526 13.8047C2.32029 13.9298 2.48986 14 2.66667 14C3.72753 14 4.74495 13.5786 5.49509 12.8284C6.24524 12.0783 6.66667 11.0609 6.66667 10V3.33333C6.66667 2.97971 6.52619 2.64057 6.27614 2.39052C6.02609 2.14048 5.68696 2 5.33333 2H3.33333Z"
                      stroke="white"
                      strokeWidth="1.33333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Testimonial content */}
                <div className="flex flex-col mb-4">
                  <p className="text-[#0D0D0D] font-bold text-[18px] sm:text-[20px]">
                    {item.name}
                  </p>
                  <p className="text-[#0D0D0D] text-[14px] sm:text-[16px]">
                    {item.location}
                  </p>
                  <p className="flex items-center gap-1 mt-2">
                    {Array.from({ length: item.rating.value }).map((_, index) => (
                      <span
                        key={index}
                        dangerouslySetInnerHTML={{ __html: item.rating.icon }}
                      />
                    ))}
                  </p>

                </div>
                <p className="text-[#0D0D0D] text-justify text-[16px] sm:text-[18px] lg:text-[20px] leading-relaxed mb-4">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          {/* Mobile Auto Sliding */}
<div className="sm:hidden mt-6 overflow-hidden">
  <div className="flex items-stretch w-max animate-marquee pause-on-hover gap-4">

    {[...testimonials, ...testimonials].map((item, index) => (
      <div key={index} className="min-w-[85vw] max-w-[85vw] flex">
        <div className="relative bg-white border border-gray-100 rounded-2xl shadow-md p-4 flex flex-col h-full">

          {/* SAME card content */}
          {/* <div className="absolute -top-3 -left-3 w-8 h-8 rounded-4xl flex items-center justify-center bg-gradient-to-br from-[#5B3EA8] to-[#3A2770] shadow-md">
           
          </div> */}

          <div className="flex flex-col mb-4">
            <p className="font-bold">{item.name}</p>
            <p>{item.location}</p>
            <div className="flex mt-2">
              {Array.from({ length: item.rating.value }).map((_, i) => (
                <span key={i} dangerouslySetInnerHTML={{ __html: item.rating.icon }} />
              ))}
            </div>
          </div>

          <p className="text-justify text-sm flex-grow">
            {item.text}
          </p>

        </div>
      </div>
    ))}

  </div>
</div>
        </div>
      </section>

      <center className="mb-10 lg:mb-15 px-4">
        <div className="flex flex-wrap justify-center gap-4 mt-8 lg:mt-0 px-4">
          {/* Hardcopy Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=hardcopy&reference=${ref}`)
            }
            className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#5B3EA8] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] w-full sm:w-auto box 
          box-shadow shadow-2xl"

          >
            <span className="cta-text">📘 Get Your Hard Copy Now</span>
          </button>

          {/* eBook Button */}
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
            }
            className="flex items-center justify-center gap-2 cursor-pointer rounded-lg bg-[#5B3EA8] px-4 sm:px-6 py-3 text-white font-medium text-[16px] sm:text-[18px] hover:bg-[#3A2770] w-full sm:w-auto box 
          box-shadow shadow-2xl"
          >

            <span className="cta-text">📥 Get Your Digital Copy Now</span>
          </button>
        </div>
      </center>

      {/* Learnings Section */}
      <section className="bg-[#f5f7fa] py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl lg:text-[50px] font-serif font-bold text-center text-[#2b1b5a] leading-snug">
          What you will Learn in the
          <br />
          <span className="text-[#5B3EA8]">
            FDI and Property Market Evolution Book
          </span>
        </h2>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 my-10">

          {/* Left scrollable content */}
          <div
            className="flex-1 h-[350px] lg:h-[420px] overflow-y-auto w-full p-4 "
            style={{ scrollbarWidth: "none" }}
          >
            <div className="flex flex-col gap-4">
              {learnings.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-gray-50 rounded-lg p-3 shadow-sm border border-gray-100"
                >
                  <div className="mt-1 bg-[#5B3EA8] p-1 rounded-full flex-shrink-0">
                    <Check className="text-white w-4 h-4" />
                  </div>
                  <p className="text-gray-700 text-sm sm:text-[20px] leading-relaxed">
                    <span className="font-bold">{item.title}</span> {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Book Image */}
          <div className="flex-1 flex justify-center lg:justify-end items-center lg:h-[420px]">
            <img loading="lazy"
              src={bimg}
              alt="FDI & Property Market Evolution Book"
              className="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[500px] xl:w-[550px] drop-shadow-2xl object-contain"
            />
          </div>
        </div>
      </section>


      <center className="my-10 lg:my-15 px-4">
        <CTA_button />
      </center>

      {/* Who Is For Section */}
      <section className="bg-[#f9f8fc] py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2
            className="font-serif font-bold text-[50px] leading-[60px] tracking-normal text-center"
          >
            Who is{" "}
            <span className="text-[#5B3EA8]">
              FDI and Property Market Evolution
            </span>{" "}
          </h2>
          <h2 className="font-tinos font-bold text-[51px] leading-[60px] tracking-normal text-center">
            <span className="text-[#5B3EA8]">Book</span> for?
          </h2>

          {/* Grid */}
          <div className="mt-8 lg:mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            {whoisfor.slice(0, 4).map((item, idx) => (
              <div
                key={idx}
                className="bg-white border-l-4 border-[#3A2770] border-opacity-20 rounded-xl p-4 sm:p-6 text-left shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3 sm:mb-4">
                  <div className="p-2 bg-[#f2edff] rounded-lg">{item.icon}</div>
                  <div className="flex flex-col">
                    <h3 className="font-bold text-base sm:text-[24px] text-[#1a1a1a]">{item.title}</h3>
                    <p className="text-[#0D0D0D] mb-0 text-sm sm:text-[20px]">
                      {item.desc}
                    </p>
                    <ul className="list-disc list-inside text-[#0D0D0D] space-y-1 text-xs sm:text-[20px] mt-1">
                      {item.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Last Card */}
          <div className="mt-8 lg:mt-12">
            <div className="bg-white border-l-4 border-[#3A2770] border-opacity-20 rounded-xl p-4 sm:p-6 text-left shadow-sm hover:shadow-md transition-all duration-300 max-w-xl mx-auto">
              <div className="flex items-start gap-3 mb-3 sm:mb-4">
                <div className="p-2 bg-[#f2edff] rounded-lg">{whoisfor[4].icon}</div>
                <div className="flex flex-col">
                  <h3 className="font-semibold text-base sm:text-[24px] text-[#1a1a1a]">{whoisfor[4].title}</h3>
                  <p className="text-[#0D0D0D] mb-0 text-sm sm:text-[20px]">{whoisfor[4].desc}</p>
                  <ul className="list-disc list-inside text-[#0D0D0D] space-y-1 text-xs sm:text-[20px] mt-1">
                    {whoisfor[4].points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <center className="lg:my-10 lg:px-50">
        <img loading="lazy"
          src={thought}
          className="w-full"
          alt="Thought"
        />
      </center>

      <center className="my-10 lg:my-15 px-4">
        <CTA_button />
      </center>

      <center className="my-8 lg:my-10 px-4">
        <img loading="lazy"
          src={frame}
          className="w-full max-w-[300px] lg:max-w-none"
          alt="Frame"
        />
      </center>

      <center className="my-10 lg:my-15 px-4">
        <CTA_button />
      </center>

      {/* Benefits Section */}
      <section
        id="benefits"
        className="relative py-12 lg:py-20 px-4 sm:px-6 lg:px-12 text-white"
        style={{
          backgroundImage: `url(${image10})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto relative z-10">
          <h2 className="font-ibmplex text-center text-[32px] sm:text-[40px] lg:text-[50px] font-bold leading-tight">
            <span className="text-white">Why You Should Read </span>
            <span className="text-[#FFD700]">
              FDI and Property Market Evolution Book?
            </span>
          </h2>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center text-white mt-2">
            Gain a deeper understanding of how strategic policies, global
            capital, and visionary
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center text-white mb-8 lg:mb-6">
            leadership shaped one of the world's most dynamic real estate
            markets.
          </p>
          <div className="space-y-4 lg:space-y-6 px-4">
            <div className="bg-[#FFFFFF0F] border border-[#FFFFFF40] flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-4 sm:px-6 lg:px-8 rounded-lg">
              <div className="bg-[#FFD700] text-black p-2 flex justify-center items-center rounded-full flex-shrink-0">
                <Globe className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium">
                  Understand Global Investment Dynamics
                </div>
                <div className="text-[#FFFFFFCC] text-[14px] lg:text-[16px]">
                  Gain clarity on how FDI shapes economies, industries, and long-term growth opportunities.
                </div>
              </div>
            </div>
            <div className="bg-[#FFFFFF0F] border border-[#FFFFFF40] flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-4 sm:px-6 lg:px-8 rounded-lg">
              <div className="bg-[#FFD700] text-black p-2 flex justify-center items-center rounded-full flex-shrink-0">
                <BookOpen className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium">
                  Decode the UAE's Economic Transformation
                </div>
                <div className="text-[#FFFFFFCC] text-[14px] lg:text-[16px]">
                  Learn how strategic reforms and leadership turned the UAE into a global investment powerhouse.
                </div>
              </div>
            </div>
            <div className="bg-[#FFFFFF0F] border border-[#FFFFFF40] flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-4 sm:px-6 lg:px-8 rounded-lg">
              <div className="bg-[#FFD700] text-black p-2 flex justify-center items-center rounded-full flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium">
                  Bridge Theory and Real-World Application
                </div>
                <div className="text-[#FFFFFFCC] text-[14px] lg:text-[16px]">
                  Discover a research-backed yet practical understanding of property markets and investor behaviour.
                </div>
              </div>
            </div>
            <div className="bg-[#FFFFFF0F] border border-[#FFFFFF40] flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-4 sm:px-6 lg:px-8 rounded-lg">
              <div className="bg-[#FFD700] text-black p-2 flex justify-center items-center rounded-full flex-shrink-0">
                <Target className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium">
                  Empower Your Investment Perspective
                </div>
                <div className="text-[#FFFFFFCC] text-[14px] lg:text-[16px]">
                  Build a global mindset to identify, analyse, and capitalise on emerging market opportunities.
                </div>
              </div>
            </div>
            <div className="bg-[#FFFFFF0F] border border-[#FFFFFF40] flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4 px-4 sm:px-6 lg:px-8 rounded-lg">
              <div className="bg-[#FFD700] text-black p-2 flex justify-center items-center rounded-full flex-shrink-0">
                <FileText className="w-5 h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="font-ibmplex text-white text-[18px] lg:text-[20px] font-medium">
                  Learn from Proven Case Studies
                </div>
                <div className="text-[#FFFFFFCC] text-[14px] lg:text-[16px]">
                  Explore data-driven examples and success stories from Dubai, Abu Dhabi, and beyond.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 mt-8 lg:mt-18 justify-center px-4">
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=hardcopy&reference=${ref}`)
            }
            className="cursor-pointer bg-[#FFD700] border border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
          >
            <span
              style={{
                animation: "breathe 2s ease-in-out infinite",
                display: "inline-block",
              }}
            >
              <span className="cta-text">📘 Get Your Hard Copy Now</span>
            </span>
          </button>
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
            }
            className="cursor-pointer bg-[#FFD700] border border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
          >
            <span
              style={{
                animation: "breathe 2s ease-in-out infinite",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.25rem",
              }}
            >

              <span className="cta-text"> 📥 Get Your Digital Copy Now</span>
            </span>
          </button>
        </div>
      </section>

      {/* Chapters Section */}
      <section>
        <div className="relative bg-white py-8 lg:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
          {/* Purple gradient background - centered */}
          <div className="absolute inset-0 flex items-start justify-center">
            <div className="w-150 rounded-full max-w-2xl h-150 bg-gradient-to-b from-purple-200 via-purple-100 to-transparent opacity-50 blur-2xl"></div>
          </div>
          <div className="max-w-5xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-8 lg:mb-16">
              <h2 className="font-ibmplex text-center text-[32px] sm:text-[40px] lg:text-[50px] font-bold leading-tight mb-4 lg:mb-6">
                <span className="text-black">Chapter Highlights Of </span>
                <span className="text-[#5B3EA8]">
                  FDI & Property Market Evolution Book
                </span>
              </h2>
              <p className="text-[14px] lg:text-[16px] text-center text-black">
                A deep dive into the key lessons, strategies, and systems that
                turn ordinary investors into $10M+ wealth builders.
              </p>
            </div>

            {/* Chapter Timeline */}
            <div className="relative max-w-4xl mx-auto">
              {/* Chapters */}
              <div className="space-y-0">
                {chapters.map((chapter, index) => (
                  <div key={index} className="relative">
                    {/* Content Layout */}
                    <div
                      className={`flex flex-col lg:flex-row items-center gap-4 lg:gap-6 mb-6 lg:mb-8 ${index % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                        }`}
                    >
                      {/* Number Badge */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-b from-[#5B3EA8] to-[#3A2770] rounded-full flex items-center justify-center text-white text-[16px] sm:text-[18px] lg:text-[20px] shadow-lg z-10 relative">
                          {chapter.number}
                        </div>
                      </div>

                      {/* Content Card */}
                      <div
                        className={`flex-1 bg-[#FAF8FB] rounded-lg p-4 sm:p-5 lg:p-6 shadow-md border border-[#FAF8FB] text-center lg:text-left ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                          }`}
                      >
                        <h3 className="font-ibmplex text-[16px] sm:text-[18px] lg:text-[20px] font-medium text-gray-900 mb-2">
                          {chapter.title}
                        </h3>
                        <p className="text-[13px] sm:text-[14px] lg:text-[15px] text-[#000000BF] leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>
                    {/* Connecting Line */}
                    {index < chapters.length - 1 && (
                      <div className="hidden lg:block absolute left-1/2 top-full w-1 h-8 bg-[#7B4BB6] -translate-x-1/2"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4 mt-8 lg:mt-15 justify-center px-4">
              <CTA_button />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section>
        <div className="bg-[#F4EEFC]">
          {/* Hero Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
                {/* Left Content */}
                <div className="flex-1 space-y-4 lg:space-y-6 flex flex-col justify-between">
                  <div>
                    <h2 className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center lg:text-left">
                      <span className="text-[#5B3EA8]">FDI & Property Market Evolution </span> Is NOT Just Another
                      Economics Book!
                    </h2>
                    <p className="text-[14px] lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 text-center lg:text-left">
                      Unlike dry academic texts filled with numbers and jargon,
                      this book transforms complex financial systems into a
                      clear, engaging journey through the UAE's rise as a global
                      investment powerhouse.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-start">
                    <img loading="lazy"
                      src={add1}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md rounded-[10px] shadow-xl"
                    />
                  </div>
                </div>

                {/* Right Content - Benefits Box */}
                <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 flex flex-col justify-start mt-6 lg:mt-0">
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#5B3EA8] mb-2">
                          📘 This book gives you:
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        Clear insights into how FDI drives real estate and
                        economic growth.
                      </li>
                      <li className="leading-relaxed">
                        A roadmap to understanding policy, confidence, and
                        investor behaviour.
                      </li>
                      <li className="leading-relaxed">
                        Real case studies from Dubai, Abu Dhabi, and beyond.
                      </li>
                      <li className="leading-relaxed">
                        Lessons every investor and policymaker can apply
                        globally.
                      </li>
                    </ul>

                    <div className="pt-6 lg:pt-10">
                      <p className="text-[#5B3EA8] text-center text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        The UAE's journey proves that vision, reform, and
                        openness can turn any market into a magnet for global
                        capital.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Second Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row-reverse items-stretch justify-between gap-6 lg:gap-8">
                {/* Right Content */}
                <div className="flex-1 flex flex-col self-stretch space-y-4 lg:space-y-6">
                  <div>
                    <h2 className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight ">
                      <span className="text-[#5B3EA8]">We Studied the UAE's Transformation </span> and the World Took
                      Notice
                    </h2>
                    <p className="text-[14px] lg:text-[15px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 ">
                      Gone are the days when foreign investment was limited to a
                      few privileged nations. This book shows how the UAE
                      redefined global capital flows, proving that visionary
                      reforms and strategic openness can attract opportunity
                      from every corner of the world.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <img loading="lazy"
                      src={add2}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md rounded-[10px] shadow-xl"
                    />
                  </div>
                </div>

                {/* Left Content - Success Box */}
                <div className="flex-1 flex flex-col self-stretch  bg-[#FBF6FD] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 justify-start mt-6 lg:mt-0 ">
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-start gap-3 pt-4 lg:pt-10">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#5B3EA8] mb-2">
                          Our Insights Reveal How Nations Build Global
                          Confidence
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        Crafted policies that welcomed international investors.
                      </li>
                      <li className="leading-relaxed">
                        Balanced economic diversification with sustainable
                        development.
                      </li>
                      <li className="leading-relaxed">
                        Turned FDI into a tool for nation-building and long-term
                        wealth creation.
                      </li>
                    </ul>

                    <div className="pt-4 lg:pt-6">
                      <p className="text-[#5B3EA8] text-center text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        A model that inspires economies worldwide where policy
                        meets purpose and investment meets impact.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Third Section */}
          <section className="py-8 lg:py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
                {/* Left Content */}
                <div className="flex-1 space-y-4 lg:space-y-6 flex flex-col justify-between">
                  <div>
                    <h2 className="font-ibmplex text-[24px] sm:text-[28px] lg:text-[35px] font-bold text-black leading-tight text-center lg:text-left">
                      Our Approach to Understanding Growth Changes <span className="text-[#5B3EA8]">How You See
                        the World</span>
                    </h2>
                    <p className="text-[14px] lg:text-[16px] text-[#000000BF] leading-relaxed mt-4 lg:mt-6 text-center lg:text-left">
                      By following Dr. Mamata Jain's proven systems, investors are now
                      creating income that works for them, not because of them.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-start">
                    <img loading="lazy"
                      src={add3}
                      alt="Book with rental properties"
                      className="w-full max-w-[280px] sm:max-w-md rounded-[10px] shadow-xl"
                    />
                  </div>
                </div>

                {/* Right Content - Benefits Box */}
                <div className="flex-1 bg-[#FBF6FD] rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 flex flex-col justify-start mt-6 lg:mt-0">
                  <div className="space-y-4 lg:space-y-6">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-semibold text-[#5B3EA8] mb-2">
                          You'll discover how to:
                        </p>
                      </div>
                    </div>

                    <ul className="list-disc text-black text-[14px] sm:text-[16px] lg:text-[18px] space-y-3 ml-5">
                      <li className="leading-relaxed">
                        Analyse FDI patterns that shape global property markets.
                      </li>
                      <li className="leading-relaxed">
                        Identify sustainable opportunities in emerging
                        economies.
                      </li>
                      <li className="leading-relaxed">
                        Understand the interplay between governance, capital,
                        and growth.
                      </li>
                    </ul>

                    <div className="pt-6 lg:pt-10">
                      <p className="text-[#5B3EA8] text-center text-[16px] sm:text-[18px] lg:text-[20px] font-medium leading-relaxed">
                        This is the freedom that comes from understanding your
                        money, your market, and your mindset.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* <center className="my-10 lg:my-15 px-4">
        <CTA_button />
      </center> */}

      {/* Final CTA Section */}
      <section
        id="benefits"
        className="relative py-12 lg:py-20 px-4 sm:px-6 lg:px-12 text-white"
        style={{
          backgroundImage: `url(${backimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto relative z-10">
          <h2 className="font-ibmplex text-center text-[#FFD700] text-[20px] sm:text-[22px] lg:text-[24px] font-bold leading-tight mb-4 lg:mb-5">
            Shape the Future of Global Investment Today
          </h2>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center text-white mt-2">
            Foreign Direct Investment is more than a flow of capital it's the
            force that shapes nations,
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center text-white mt-2">
            markets, and lasting legacies. Discover how the UAE transformed its
            vision into a global
          </p>
          <p className="text-[14px] sm:text-[16px] lg:text-[18px] text-center text-white mt-2">
            investment success story and how you can learn from it.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 mt-8 lg:mt-10 justify-center px-4">
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=hardcopy&reference=${ref}`)
            }
            className="cursor-pointer bg-[#FFD700] border border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
          >
            <span
              style={{
                animation: "breathe 2s ease-in-out infinite",
                display: "inline-block",
              }}
            >
              <span className="cta-text">📘 Get Your Hard Copy Now</span>
            </span>
          </button>
          <button
            onClick={() =>
              (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
            }
            className="cursor-pointer bg-[#FFD700] border border-[#F9C646] text-black px-4 sm:px-8 lg:px-12 py-3 lg:py-4 rounded-[8px] text-[14px] lg:text-[17px] font-medium w-full sm:w-auto"
          >
            <span
              style={{
              
                animation: "breathe 2s ease-in-out infinite",
                display: "inline-block",
           
              }}
              
            >
              <span className="cta-text">
              📥
              Get
              Your Digital Copy Now
              </span>
            </span>
          </button>
        </div>
        <p
          className="text-[12px] lg:text-[14px] text-center text-white mt-6 lg:mt-8"
          style={{ fontFamily: "'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif" }}
        >
          Available in India{' '}
          <span style={{ display: 'inline-flex', verticalAlign: 'middle', width: '1em', height: '1em', marginLeft: '0.25em', marginRight: '0.25em' }}>
            {/* India flag SVG */}
            <svg
              viewBox="0 0 36 36"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              role="img"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              style={{ width: '100%', height: '100%' }}
            >
              <path fill="#138808" d="M0 27a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4v-4H0v4z"></path>
              <path fill="#EEE" d="M0 13h36v10H0z"></path>
              <path fill="#F93" d="M36 13V9a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v4h36z"></path>
              <circle fill="navy" cx="18" cy="18" r="4"></circle>
              <circle fill="#EEE" cx="18" cy="18" r="3"></circle>
              <path fill="#6666B3" d="M18 15l.146 2.264 1.001-2.035-.73 2.147 1.704-1.498-1.497 1.705 2.147-.731-2.035 1.002L21 18l-2.264.146 2.035 1.001-2.147-.73 1.497 1.704-1.704-1.497.73 2.147-1.001-2.035L18 21l-.146-2.264-1.002 2.035.731-2.147-1.705 1.497 1.498-1.704-2.147.73 2.035-1.001L15 18l2.264-.146-2.035-1.002 2.147.731-1.498-1.705 1.705 1.498-.731-2.147 1.002 2.035z"></path>
              <circle fill="navy" cx="18" cy="18" r="1"></circle>
            </svg>
          </span>
          and UAE{' '}
          <span style={{ display: 'inline-flex', verticalAlign: 'middle', width: '1em', height: '1em', marginLeft: '0.25em', marginRight: '0.25em' }}>
            {/* UAE flag SVG */}
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 496 496"
              xmlSpace="preserve"
              style={{ width: '100%', height: '100%' }}
            >
              <path style={{ fill: '#4C4B4B' }} d="M0,304v65.6C0,396.8,21.6,416,48,416h400c26.4,0,48-19.2,48-46.4V304H0z" />
              <path style={{ fill: '#49A948' }} d="M448,80H48C21.6,80,0,99.2,0,126.4V192h496v-65.6C496,99.2,474.4,80,448,80z" />
              <rect y="192" style={{ fill: '#FFFFFF' }} width="496" height="112" />
              <path style={{ fill: '#3F3F3F' }} d="M446.4,416c26.4,0,49.6-19.2,49.6-46.4V304H315.2L446.4,416z" />
              <path style={{ fill: '#369933' }} d="M448,80H48l132.8,112H496v-65.6C496,99.2,474.4,80,448,80z" />
              <polygon style={{ fill: '#CFE5E2' }} points="316,304 496,304 496,192 180,192 " />
              <path style={{ fill: '#1C8417' }} d="M448,80H48l370.4,112H496v-65.6C496,99.2,474.4,80,448,80z" />
              <polygon style={{ fill: '#BAD3CF' }} points="496,214.4 496,192 414.4,192 " />
              <path style={{ fill: '#232222' }} d="M496,368.8c0,28.8-21.6,47.2-48,47.2H48c-26.4,0-48-20.8-48-48" />
              <path style={{ fill: '#E73B36' }} d="M120,80H48C21.6,80,0,99.2,0,126.4v64v0.8v114.4v0.8v64C0,396.8,21.6,416,48,416h72V80z" />
              <polygon style={{ fill: '#DB2C2C' }} points="120,192 0,192 0,191.2 0,304.8 0,304 120,304 " />
              <path style={{ fill: '#CC2525' }} d="M0,304v2.4v64C0,396.8,21.6,416,48,416h72V304H0z" />
              <path style={{ fill: '#B70808' }} d="M0,368c0,32,21.6,48,48,48h72v-48H0z" />
              <polygon style={{ fill: '#CC2525' }} points="120,80 48,80 120,140.8 " />
              <polygon style={{ fill: '#B70808' }} points="120,80 48,80 120,100 " />
            </svg>
          </span>{' '}
          | Physical & Digital Formats
        </p>


      </section>

      {/* FAQ Section */}
      <section>
        <div
          id="faqs"
          className="bg-[#FBF6FD] py-12 lg:py-16 px-4 sm:px-6 text-black"
        >
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <h2 className="text-[#000] font-ibmplex text-center text-[32px] sm:text-[40px] lg:text-[50px] font-bold mb-8 lg:mb-12 leading-tight">
              Frequently Asked<span className="text-[#7B4BB6]"> Questions</span>
            </h2>

            {/* FAQ Items */}
            <div className="space-y-3 lg:space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[8px] border border-[#7B4BB6] overflow-hidden transition-all duration-200 hover:shadow-md"
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-800 pr-4">
                      {faq.question}
                    </h3>
                    <span className="text-[#7B4BB6] flex-shrink-0">
                      {openIndex === index ? (
                        <X size={20} className="sm:w-6 sm:h-6" />
                      ) : (
                        <Plus size={20} className="sm:w-6 sm:h-6" />
                      )}
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2">
                      <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                </div>

              ))}
            </div>
          </div>
        </div>
        <center className="my-10 lg:my-15 px-4">
          <CTA_button />
        </center>

      </section>

      {/* Footer */}
      <section>
        <footer className="bg-gradient-to-br from-[#5B3EA8] to-[#3A2770] text-white mb-10 lg:mb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
            {/* Logo Section - Full Width */}
            <div className="mb-6 lg:mb-8 text-center lg:text-left">
              <img loading="lazy"
                src={logo}
                alt="1XL Infra Logo"
                className="h-10 lg:h-auto lg:w-[20%]  md:mt-5 lg:mx-0"
              />
            </div>

            {/* Main Footer Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:gap-12">
              {/* About the Book */}
              <div className="text-center lg:text-left">
                {/* <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 text-[#F9C646]">
                  About the Book
                </h3> */}
                <p className="text-gray-200 text-[18px] lg:text-[16px] leading-relaxed text-justify font-weight-400">
                  A deep dive into how visionary policies and foreign investments transformed the UAE into a global real estate powerhouse.
                </p>
              </div>

              {/* Quick Links */}
              <div className=" text-left lg:text-left md:-mt-10 lg:-mt-10 md:ml-17 xl:ml-15 lg:ml-7">
                <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 text-[#F9C646]">
                  Quick Links
                </h3>
                <ul className="space-y-2 lg:space-y-2">
                  {links.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.src}
                        className="text-white text-[14px] lg:text-[16px] transition-all inline-block py-1 rounded-md hover:bg-white/10"
                      >
                        {link.link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div className="text-left lg:text-left lg:-mt-10">
                <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 text-[#F9C646]">
                  Legal
                </h3>
                <ul className="space-y-2 lg:space-y-2">
                  {[
                    {
                      name: "Privacy Policy",
                      path: "/books/fpme/privacy-policy",
                    },
                    { name: "Terms & Conditions", path: "/books/fpme/terms" },
                    {
                      name: "Return Policy",
                      path: "/books/fpme/return-policy",
                    },
                    {
                      name: "Shipping Policy",
                      path: "/books/fpme/shipping-policy",
                    },
                    {
                      name: "Payment Policy",
                      path: "/books/fpme/payment-policy",
                    },
                    {
                      name: "Cookie Policy",
                      path: "/books/fpme/cookie-policy",
                    },
                  ].map((item, idx) => (
                    <li key={idx}>
                      <a
                        href={item.path}
                        className="text-gray-200 hover:text-white text-[14px] lg:text-[16px] transition-all inline-block py-1 rounded-md hover:bg-white/10"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect With Us */}
              <div className="text-left items-start justify-items-start lg:text-left lg:-mt-9 md:ml-14 lg:ml-0">
                <h3 className="text-[18px] lg:text-[20px] font-bold mb-3 lg:mb-4 text-[#F9C646]">
                  Connect With Us
                </h3>

                {/* Email */}
                <a
  href="mailto:support@1XL.com"
  onClick={(e) => {
    if (window.innerWidth > 768) {
      window.open(
        "https://mail.google.com/mail/?view=cm&fs=1&to=support@1XL.com",
        "_blank"
      );
      e.preventDefault();
    }
  }}
  className="flex items-center gap-2 text-gray-200 hover:text-white hover:bg-white/10 text-sm mb-6 group cursor-pointer"
>
                  <svg
                    className="w-5 h-5 xl:mt-1.5 flex-shrink-0"
                    fill="none" npm
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all text-[18px]">
                    support@1XL.com
                  </span>
                </a>

                <div className="flex flex-wrap justify-center lg:justify-start gap-2 pb-2">
                  {/* Social media icons */}
                  <a
                    href="https://www.instagram.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Instagram
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* Other social icons remain the same with responsive sizing */}
                  <a
                    href="https://www.linkedin.com/company/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#0077b5] rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      LinkedIn
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.facebook.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#1877f2] rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Facebook"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Facebook
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.youtube.com/@MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#ff0000] rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="YouTube"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      YouTube
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>

                  <a
                    href="https://x.com/MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="X"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      X
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.threads.com/@MamataJain1XL"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-black rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Threads"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Threads
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 16 16"
                    >
                      <path
                        fill="#fff"
                        d="M6.321 6.016c-.27-.18-1.166-.802-1.166-.802c.756-1.081 1.753-1.502 3.132-1.502c.975 0 1.803.327 2.394.948s.928 1.509 1.005 2.644q.492.207.905.484c1.109.745 1.719 1.86 1.719 3.137c0 2.716-2.226 5.075-6.256 5.075C4.594 16 1 13.987 1 7.994C1 2.034 4.482 0 8.044 0C9.69 0 13.55.243 15 5.036l-1.36.353C12.516 1.974 10.163 1.43 8.006 1.43c-3.565 0-5.582 2.171-5.582 6.79c0 4.143 2.254 6.343 5.63 6.343c2.777 0 4.847-1.443 4.847-3.556c0-1.438-1.208-2.127-1.27-2.127c-.236 1.234-.868 3.31-3.644 3.31c-1.618 0-3.013-1.118-3.013-2.582c0-2.09 1.984-2.847 3.55-2.847c.586 0 1.294.04 1.663.114c0-.637-.54-1.728-1.9-1.728c-1.25 0-1.566.405-1.967.868ZM8.716 8.19c-2.04 0-2.304.87-2.304 1.416c0 .878 1.043 1.168 1.6 1.168c1.02 0 2.067-.282 2.232-2.423a6.2 6.2 0 0 0-1.528-.161"
                      />
                    </svg>
                  </a>

                  <a
                    href="https://www.pinterest.com/MamataJain1XL/"
                    className="relative group w-7 h-7 lg:w-8 lg:h-8 bg-[#e60023] rounded flex items-center justify-center hover:scale-110 transition-transform"
                    aria-label="Pinterest"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 whitespace-nowrap z-10">
                      Pinterest
                    </span>
                    <svg
                      className="w-4 h-4 lg:w-5 lg:h-5"
                      fill="white"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 my-6 lg:my-8 "></div>

            {/* Copyright */}
            <p className="text-center text-gray-300 text-xs lg:text-sm md:pb-10">
              © {new Date().getFullYear()}
              <a
                href="https://drmamatajain.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 cursor-pointer"
              >
                {" "}
                Dr. Mamata Dhiraj Jain.{" "}
              </a>
              All Rights Reserved.
            </p>
          </div>
        </footer>
      </section>

      {/* ✅ Sticky Footer - Single Line Responsive */}
      <div className="fixed border-1 rounded-t-xl border-[#FFD700] bottom-0 left-0 right-0 bg-[#3A2770] shadow-2xl z-50">
        <div className="flex items-center justify-between gap-2 px-2 sm:px-4 lg:px-8 py-1 lg:py-3 overflow-x-auto no-scrollbar">

          <div className="cta-dynamic-footer flex-shrink-0 lg:w-[180px] text-center sm:px-4 rounded-md sm:min-w-[110px]">
            <span className="text-purple-900 cta-text font-bold text-[20px] sm:text-[25px] lg:text-[30px] whitespace-nowrap">
              {pricing.symbol}{pricing.amount}  <span className="line-through text-[25px] items-center">{pricing.symbol}{pricing.discount}</span>
            </span>
          </div>


          <div className="flex-1 flex items-center justify-center min-w-[100px] sm:min-w-[120px]">
            <div className="text-center">
              <p className="text-white text-[10px] sm:text-[13px] mb-0">
                Offer Will Expire In
              </p>
              <div className="flex items-center justify-center gap-[2px] sm:gap-2">

                <div className="text-center">
                  <div className="text-[#FFD700] font-bold text-[16px] sm:text-[20px] lg:text-[24px]">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </div>
                  <div className="text-white text-[8px] sm:text-[10px] lg:text-[12px]">
                    Hours
                  </div>
                </div>
                <span className="text-[#FFD700] font-bold text-[16px] sm:text-[20px] lg:text-[24px] pb-2 sm:pb-3 lg:pb-4">
                  :
                </span>


                <div className="text-center">
                  <div className="text-[#FFD700] font-bold text-[16px] sm:text-[20px] lg:text-[24px]">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </div>
                  <div className="text-white text-[8px] sm:text-[10px] lg:text-[12px]">
                    Minutes
                  </div>
                </div>
                <span className="text-[#FFD700] font-bold text-[16px] sm:text-[20px] lg:text-[24px] pb-2 sm:pb-3 lg:pb-4">
                  :
                </span>


                <div className="text-center">
                  <div className="text-[#FFD700] font-bold text-[16px] sm:text-[20px] lg:text-[24px]">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </div>
                  <div className="text-white text-[8px] sm:text-[10px] lg:text-[12px]">
                    Seconds
                  </div>
                </div>
              </div>
            </div>
          </div>


          <button onClick={() =>
            (window.location.href = `/books/fpme/checkout?type=ebook&reference=${ref}`)
          } className="cursor-pointer bg-white text-purple-900 lg:w-[160px] text-[18px] sm:text-[22px] lg:text-[25px] flex-shrink-0 cta-text font-semibold px-2 sm:px-4 lg:px-5 py-1 sm:py-2 rounded-md hover:bg-gray-100 transition duration-200 text-[10px] sm:text-[12px] whitespace-nowrap">
            Order Now
          </button>
        </div>
      </div>

      {/* Hide scrollbars */}
      <style>
        {`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}
      </style>
    </>
  );
}

export default Landing_page; 