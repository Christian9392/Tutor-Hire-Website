import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import { AuthProvider } from "../context/AuthContext";
import { DataProvider } from "../context/DataContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <DataProvider>
        <Header/>
        <Navigation/>
        <Component {...pageProps} />
        <Footer/>
      </DataProvider>
    </AuthProvider>
  );
}
