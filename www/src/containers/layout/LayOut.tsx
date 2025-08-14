import { useRouter } from "next/router";
import { ReactNode } from "react";
import Topbar from "./Topbar";
import Navbar from "./Navbar";
import Footer from "./footer";


interface LayoutProps {
    children: ReactNode; // ✅ Instead of `any`
  }


  const LayOut = ({ children }: LayoutProps) =>{

const router = useRouter();
const { cn } = router.query;
const { instantform } = router.query;
const { menu } = router.query;
        
    return(
        <>
        
            <noscript>
                <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-5CDMS74"
            height="0" width="0" style={{ display: 'none', visibility: 'hidden' }}></iframe></noscript>
            {/* <Topbar/> */}
            <Navbar/>
            {children}
            <Footer/>
        
        </>
    )
}
export default LayOut