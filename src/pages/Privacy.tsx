import React from 'react';

const Privacy = () => {
  return (
    <div className="pt-24">
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-display font-extrabold mb-12">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
            <p>
              At Feliz Auto Detail, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or use our services.
            </p>
            
            <h2 className="text-2xl font-bold text-navy">Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, such as when you request a quote, schedule a service, or contact us. This may include your name, email address, phone number, vehicle information, and service address.
            </p>

            <h2 className="text-2xl font-bold text-navy">How We Use Your Information</h2>
            <p>
              We use the information we collect to provide and improve our services, communicate with you, and send you updates or promotional offers if you have opted in to receive them.
            </p>

            <h2 className="text-2xl font-bold text-navy">Information Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties. We may share your information with service providers who perform services on our behalf, such as payment processing or email delivery.
            </p>

            <h2 className="text-2xl font-bold text-navy">Security</h2>
            <p>
              We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-navy">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
