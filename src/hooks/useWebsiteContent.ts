import { useState, useEffect } from 'react';
import { WebsiteContent, getWebsiteContent } from '../services/content';

export function useWebsiteContent(pageName?: string) {
  const [content, setContent] = useState<WebsiteContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchContent = async () => {
      try {
        const data = await getWebsiteContent(pageName);
        if (isMounted) {
          // Only store active content for public usage
          setContent(data.filter(d => d.is_active));
        }
      } catch (err) {
        console.error('Failed to load website content:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchContent();
    return () => { isMounted = false; };
  }, [pageName]);

  const getSection = (sectionKey: string) => content.find(c => c.section_key === sectionKey);

  return { content, loading, getSection };
}
