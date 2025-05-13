import Footer from "@/components/footer";
import Header from "@/components/header";
import Navigation from "@/components/navigation";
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
