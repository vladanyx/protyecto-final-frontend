import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "../views/Home"
import { AboutUs } from "../views/AboutUs"
import { Contact } from "../views/Contact"
import { Header } from "../components/Header"


const RouterApp = () => {

    return<>
    <BrowserRouter>
        <Header />
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about-us" element={<AboutUs/>}/>
            <Route path="/contact" element={<Contact/>}/>
        </Routes>
    </BrowserRouter>
    </>

}

export { RouterApp }