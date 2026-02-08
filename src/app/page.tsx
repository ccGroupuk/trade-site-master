import config from "@/data/config.json";
import LeadForm from "@/components/LeadForm";

export const metadata = {
  title: config.seo.title,
  description: config.seo.description,
};

export default function Home() {
  return (
    <main className="min-h-screen font-sans">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {config.hero.headline}
          </h1>
          <p className="text-xl mb-8 text-slate-300">
            {config.hero.subheadline}
          </p>
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition"
          >
            {config.hero.cta_text}
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">
            Our {config.identity.trade_type} Services in {config.identity.city_name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <h3 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h3>
                <p className="text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Lead Form Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-slate-800">
            Contact {config.identity.business_name}
          </h2>
          <div className="bg-slate-50 p-8 rounded-xl shadow-inner">
            <LeadForm />
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center">
        <p>&copy; {new Date().getFullYear()} {config.identity.business_name}. Serving {config.identity.city_name} and surrounding areas.</p>
      </footer>
    </main>
  );
}
