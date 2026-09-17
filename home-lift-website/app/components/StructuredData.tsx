export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "KVM Home Lift",
    url: "https://kvm-home-lift-website.vercel.app/",
    telephone: "9344514978",
    email: "kvmhomelift@gmail.com",
    description:
      "KVM Home Lift provides modern and reliable home lift solutions in Chennai.",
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