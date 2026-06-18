export default function Location() {
  return (
    <section id="location" className="py-16 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-light mb-8">Location</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-lg font-light mb-4">
              Join us in beautiful Cagliari, Sardinia
            </p>
            <div className="space-y-3 text-gray-600">
              <p>
                <span className="font-light">City:</span> Cagliari, Sardinia
              </p>
              <p>
                <span className="font-light">Country:</span> Italy
              </p>
              <p>
                <span className="font-light">Date:</span> June 19, 2026
              </p>
              <p>
                <span className="font-light">Time:</span> 9:00 AM - 5:30 PM
              </p>
            </div>
          </div>
          <div className="bg-gray-300 rounded-sm h-64 flex items-center justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.8547625547385!2d9.121670676412034!3d39.22696197143849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12dddc51c8c1d115%3A0x1234567890abcdef!2sCargliari%2C%20Italy!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
