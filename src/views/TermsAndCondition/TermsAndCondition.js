"use client";
import React from "react";
import Layout from "../../layout/Layout";

const TermsAndCondition = () => {
  return (
    <Layout headerEle={"Terms And Conditions"} backButton={true}>
      <div className="mt-[90px] px-4 pb-24 max-w-3xl mx-auto text-neutral-300 leading-relaxed">
        <p className="text-xs text-neutral-400">Last update 10/12/2024</p>
        <p className="mt-4">Welcome to The Abani. By accessing or using our website theabani.com, you agree to be bound by the following terms and conditions. Please read them carefully.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Acceptance of Terms</h2>
        <p>By using our website, you agree to comply with and be bound by these terms and conditions. If you do not agree with these terms, you should not use our website.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Eligibility</h2>
        <p>You must be at least 18 years old or have the consent of a parent or guardian to use our services. By placing an order, you represent that you meet these requirements.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Products and Services</h2>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Availability: All products are subject to availability. We reserve the right to limit quantities or discontinue any product without prior notice.</li>
          <li>Product Descriptions: We strive to ensure that the descriptions and images of products are accurate, but we do not guarantee that all information is error-free.</li>
          <li>Pricing: Prices are subject to change without notice. We are not responsible for typographical or pricing errors.</li>
        </ul>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Orders and Payment</h2>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Order Confirmation: Once you place an order, you will receive an email confirmation. This does not guarantee acceptance of your order.</li>
          <li>Payment: We accept online payments and cash after service. Payments must be completed to secure your service.</li>
          <li>Cancellations: Orders can only be canceled before stylists are dispatched.</li>
        </ul>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Shipping and Delivery</h2>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Shipping Policy: Service location and timing are selected at checkout.</li>
          <li>Delays: We are not responsible for delays caused by external traffic or unexpected styling delays from previous slots.</li>
          <li>Service Areas: Services are delivered directly to your home within our active zones.</li>
        </ul>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Returns and Refunds</h2>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Return Policy: Styling products once used or sessions completed are non-refundable.</li>
          <li>Refunds: Refunds for canceled bookings will be processed within standard bank timelines.</li>
        </ul>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">User Accounts</h2>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Account Creation: You may be required to create an account to access certain features.</li>
          <li>Responsibility: You are responsible for maintaining the confidentiality of your account details.</li>
          <li>Termination: We reserve the right to suspend or terminate your account for any breach of these terms.</li>
        </ul>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Intellectual Property</h2>
        <p>All content on this website, including text, graphics, logos, and images, is the property of The Abani and is protected by copyright laws. You may not reproduce, distribute, or modify any content without written consent.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Limitation of Liability</h2>
        <p>We are not liable for any indirect, incidental, or consequential damages arising from your use of our website or purchase of products.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Governing Law</h2>
        <p>These terms are governed by the laws of India. Any disputes will be resolved in the courts of India.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Changes to Terms</h2>
        <p>We reserve the right to update these terms at any time. Any changes will be posted on this page with the updated date.</p>
        
        <h2 className="text-lg font-extrabold text-white uppercase tracking-wider mt-8 mb-2">Contact Us</h2>
        <p>If you have any questions about these terms, please contact us at:</p>
        <ul className="list-disc pl-5 mt-2 space-y-2">
          <li>Email: <span className="text-violet-400">theabanistore@gmail.com</span></li>
          <li>Phone: <span className="text-violet-400">+91 9609238676</span></li>
          <li>Address: Dumdum</li>
        </ul>
        <p className="mt-6">By using our website, you acknowledge that you have read, understood, and agreed to these terms and conditions.</p>
      </div>
    </Layout>
  );
};

export default TermsAndCondition;
