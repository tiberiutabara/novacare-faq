import { useEffect, useState } from "react";
import FAQAccordion from "../components/FAQAccordion";
import { client } from '../lib/graphql/client';
import { GET_FAQS } from '../lib/graphql/queries';

// TypeScript type for individual FAQ item
interface AccordionItemType {
  name: string;
  text: string;
}

export default function FAQPage() {
  const [title, setTitle] = useState("");
  const [faqs, setFaqs] = useState<AccordionItemType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFAQs() {
      try {
        // Fetch FAQs from Contentful
        const { data } = await client.query<any>({ query: GET_FAQS });

        // Check if FAQs exist
        if (!data.accordionCollection?.items?.length) {
          setError("No FAQs found.");
          setLoading(false);
          return;
        }

        const section = data.accordionCollection.items[0];
        setTitle(section.title);
        setFaqs(section.accordionItemsCollection.items);

      } catch (err: any) {
        console.error("Error fetching FAQs:", err.message);
        setError("Failed to fetch FAQs.");
      } finally {
        setLoading(false);
      }
    }

    fetchFAQs();
  }, []);

  if (loading) return <p>Loading FAQs...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="w-full max-w-2xl bg-white rounded-md shadow-md p-6 space-y-6">

      {/* Render title from Contentful */}
      <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">{title}</h1>

      {/* Render FAQ accordion */}
      <FAQAccordion faqs={faqs} />

    </div>
  );
}