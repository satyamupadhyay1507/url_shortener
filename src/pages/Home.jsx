import { useState } from 'react';
import { nanoid } from 'nanoid';
import { isValidURL } from '../utils/validators';
import { saveLink } from '../utils/storage';
import { logEvent } from '../utils/logger';

import {
  TextField,
  Button,
  Card,
  Typography,
  Stack,
  Snackbar,
  Grid
} from '@mui/material';

export default function Home() {
  const [entries, setEntries] = useState([
    { url: '', code: '', validity: '' }
  ]);
  const [snackbar, setSnackbar] = useState('');

  const handleChange = (index, field, value) => {
    const newEntries = [...entries];
    newEntries[index][field] = value;
    setEntries(newEntries);
  };

  const handleAdd = () => {
    if (entries.length < 5) {
      setEntries([...entries, { url: '', code: '', validity: '' }]);
    } else {
      setSnackbar('You can only shorten up to 5 URLs at once.');
    }
  };

  const handleShorten = () => {
    const now = Date.now();
    let allValid = true;

    entries.forEach((entry) => {
      if (!isValidURL(entry.url)) {
        allValid = false;
        setSnackbar('Invalid URL provided.');
        return;
      }

      const shortcode = entry.code || nanoid(6);
      const validity = parseInt(entry.validity) || 30; // default 30 min
      const expiry = now + validity * 60 * 1000;

      const data = {
        original: entry.url,
        shortcode,
        created: now,
        expiry,
        clicks: []
      };

      saveLink(data);
      logEvent('short_url_created', data);
    });

    if (allValid) {
      setSnackbar('Short URLs created successfully.');
    }
  };

  return (
    <Stack spacing={3} p={4}>
      <Typography variant="h4">URL Shortener</Typography>

      {entries.map((entry, i) => (
        <Card key={i} sx={{ p: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Original Long URL"
                value={entry.url}
                onChange={(e) => handleChange(i, 'url', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Custom Shortcode (optional)"
                value={entry.code}
                onChange={(e) => handleChange(i, 'code', e.target.value)}
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                fullWidth
                type="number"
                label="Validity in minutes (optional)"
                value={entry.validity}
                onChange={(e) => handleChange(i, 'validity', e.target.value)}
              />
            </Grid>
          </Grid>
        </Card>
      ))}

      <Button variant="outlined" onClick={handleAdd}>
        Add Another URL
      </Button>

      <Button variant="contained" color="primary" onClick={handleShorten}>
        Shorten URLs
      </Button>

      <Snackbar
        open={!!snackbar}
        autoHideDuration={4000}
        onClose={() => setSnackbar('')}
        message={snackbar}
      />
    </Stack>
  );
}