import React from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

const Layout = ({ children, headerEle, backButton, backFunction }) => {
  return (
    <>
      <Header headerEle={headerEle} backButton={backButton} backButtonFunction={backFunction} />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
