import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAllLinks, updateLink } from '../utils/storage';
import { logEvent } from '../utils/logger';
import { Typography, CircularProgress, Stack } from '@mui/material';

export default function RedirectPage() {
  const { shortcode } = useParams();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const links = getAllLinks();
    const link = links.find(l => l.shortcode === shortcode);

    if (!link) {
      setError('Short URL not found.');
      setLoading(false);
      return;
    }

    if (Date.now() > link.expiry) {
      setError('This short URL has expired.');
      setLoading(false);
      return;
    }

    // Log the click
    updateLink(shortcode, (l) => {
      const clickEntry = {
        timestamp: Date.now(),
        referrer: document.referrer || 'Direct',
        location: 'India (Mock)'
      };
      l.clicks.push(clickEntry);
      logEvent('url_clicked', { shortcode, ...clickEntry });
      return l;
    });

    setTimeout(() => {
      window.location.href = link.original;
    }, 1500); // Give time to show redirecting message
  }, [shortcode]);

  return (
    <Stack alignItems="center" justifyContent="center" p={5}>
      {loading && !error ? (
        <>
          <CircularProgress />
          <Typography mt={2}>Redirecting to original URL...</Typography>
        </>
      ) : (
        <Typography color="error">{error}</Typography>
      )}
    </Stack>
  );
}