export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KVM Home Lift",
    url: "https://kvm-home-lift-website.vercel.app/",
    telephone: "+91-9344514978",
    email: "kvmhomelift@gmail.com",
    description:
      "KVM Home Lift provides modern and reliable residential lift solutions from Karaikudi, Tamil Nadu.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "G-3, SIDCO Industrial Estate, Devakottai Rasthaa",
      addressLocality: "Karaikudi",
      addressRegion: "Tamil Nadu",
      postalCode: "630005",
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data),
      }}
    />
  );
}