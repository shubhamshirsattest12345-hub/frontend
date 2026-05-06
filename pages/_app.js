import "@/styles/globals.css";
import { Roboto, Rubik, Shadows_Into_Light } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-roboto",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-rubik",
});

const shadowsIntoLight = Shadows_Into_Light({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-shadows",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${roboto.variable} ${rubik.variable} ${shadowsIntoLight.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
