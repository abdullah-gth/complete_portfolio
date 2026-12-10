import { useEffect, useState } from "react";
import { useClickSound } from "@/hooks/useClickSound";
import { API_BASE } from "@/lib/api";

export const FloatingActions = () => {
  const [whatsappNumber, setWhatsappNumber] = useState("");

  const playClick = useClickSound();

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await fetch(`${API_BASE}/config/`);
        const result = await response.json();

        if (result.success && result.data?.whatsapp) {
          setWhatsappNumber(result.data.whatsapp);
        }
      } catch (error) {
        console.error("WhatsApp fetch error:", error);
      }
    };

    fetchConfig();
  }, []);

  const cleanNumber = (whatsappNumber || "").replace(/\D/g, "");

  const whatsappLink =
    cleanNumber && cleanNumber.length >= 10
      ? `https://wa.me/${cleanNumber}?text=Hi%20Abdullah,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`
      : "https://wa.me/923191814826?text=Hi%20Abdullah,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!";

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      onClick={playClick}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-elegant hover:scale-110 transition-spring animate-float animate-pulse-ring"
    >
      <i className="fa-brands fa-whatsapp text-4xl"></i>
    </a>
  );
};