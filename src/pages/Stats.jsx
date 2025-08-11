import { getAllLinks } from '../utils/storage';
import {
  Card,
  Typography,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  Divider,
  Button
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Stats() {
  const links = getAllLinks();
  const navigate = useNavigate();

  return (
    <Stack spacing={3} p={4}>
      <Typography variant="h4">URL Statistics</Typography>

      {links.length === 0 ? (
        <Typography>No URLs shortened yet.</Typography>
      ) : (
        links.map((link, i) => (
          <Card key={i} sx={{ p: 3 }}>
            <Stack spacing={1}>
              <Typography variant="h6">
                Original URL: <span style={{ fontWeight: 500 }}>{link.original}</span>
              </Typography>
              <Typography>
                Short URL:{' '}
                <Button
                  onClick={() => navigate(`/${link.shortcode}`)}
                  variant="text"
                  size="small"
                >
                  http://localhost:3000/{link.shortcode}
                </Button>
              </Typography>
              <Typography>
                Created At: {new Date(link.created).toLocaleString()}
              </Typography>
              <Typography>
                Expires At: {new Date(link.expiry).toLocaleString()}
              </Typography>
              <Typography>
                Total Clicks: {link.clicks.length}
              </Typography>

              {link.clicks.length > 0 && (
                <>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1">Click Details:</Typography>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell>Referrer</TableCell>
                        <TableCell>Location</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {link.clicks.map((click, j) => (
                        <TableRow key={j}>
                          <TableCell>{new Date(click.timestamp).toLocaleString()}</TableCell>
                          <TableCell>{click.referrer}</TableCell>
                          <TableCell>{click.location}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </>
              )}
            </Stack>
          </Card>
        ))
      )}
    </Stack>
  );
}