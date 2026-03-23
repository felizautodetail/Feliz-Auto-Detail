import React from 'react';

const Terms = () => {
  return (
    <div className="pt-24">
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-display font-extrabold mb-12">Terms of Service</h1>
          <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
            <p>
              By using the services provided by Feliz Auto Detail, you agree to the following terms and conditions.
            </p>
            
            <h2 className="text-2xl font-bold text-navy">Service Agreement</h2>
            <p>
              Feliz Auto Detail provides mobile automotive detailing services. We strive to provide the highest quality service, but results may vary based on the condition of the vehicle.
            </p>

            <h2 className="text-2xl font-bold text-navy">Cancellations</h2>
            <p>
              We require at least 24 hours notice for cancellations or rescheduling. Cancellations made with less than 24 hours notice may be subject to a cancellation fee.
            </p>

            <h2 className="text-2xl font-bold text-navy">Liability</h2>
            <p>
              Feliz Auto Detail is fully insured. However, we are not responsible for pre-existing damage, mechanical issues, or items left in the vehicle. Please remove all personal belongings before your service.
            </p>

            <h2 className="text-2xl font-bold text-navy">Payment</h2>
            <p>
              Payment is due upon completion of the service unless otherwise agreed upon. We accept major credit cards, Apple Pay, Google Pay, and cash.
            </p>

            <h2 className="text-2xl font-bold text-navy">Satisfaction Guarantee</h2>
            <p>
              If you are not satisfied with our service, please let us know before we leave the site, and we will do our best to make it right.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Terms;
