import { ToastContainer } from "react-toastify";
import InstallBanner from "./components/ui/InstallBanner";
import "./globals.css";
import localFont from "next/font/local";

export const metadata = {
  title: "Weather | Weather Forecast",
  description:
    "Check current weather conditions, hourly forecasts, and 7-day weather forecasts for locations around the world.",
  applicationName: "Weather",
  keywords: [
    "Weather",
    "Weather Forecast",
    "Hourly Forecast",
    "Daily Forecast",
  ],
  icons: {
    icon: "/icon/icon.jpeg",
    apple: "/icon/icon.jpeg",
  },
};

export const viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

const inter = localFont({
  src: "./fonts/InterVariable.ttf",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <ToastContainer position="top-center" />
        {children}
        <InstallBanner />
      </body>
    </html>
  );
}
